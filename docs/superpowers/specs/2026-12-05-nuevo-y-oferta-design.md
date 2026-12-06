# Productos nuevos y en oferta — diseño

Fecha: 2026-12-05 · Repos: `renacer-backend` (Spring) y `renacer-frontend` (Next.js)

## Intención

La tienda ya muestra etiquetas NUEVO/OFERTA y precio tachado, pero:

1. **Se cobra el precio completo aunque el producto esté en oferta** (carrito y `placeOrder` usan `price`, nunca `salePrice`).
2. **NUEVO no vence nunca**: `badge` se calcula al crear/editar y queda guardado.
3. **Un producto no puede ser nuevo y estar en oferta a la vez** (un solo `badge`).

Además se quiere: ofertas con fecha de inicio y fin, secciones de Novedades y Ofertas en la home, y un admin de productos (listado + formulario) más claro.

## Objetivos

- Lo que se muestra es lo que se cobra, siempre.
- "Nuevo" y "en oferta" son estados independientes que se calculan al momento de la consulta y vencen solos.
- El admin puede programar una oferta (inicio y fin opcionales) y ver de un vistazo qué está en oferta, programado o vencido.
- La home muestra Novedades y Ofertas cuando hay productos en esos estados.

## No objetivos

- Cupones, descuentos por cantidad u ofertas por categoría.
- Que el backend recalcule los precios de los pedidos (hoy `OrderService` confía en el precio que manda el front). Ese riesgo ya existía, queda anotado y no se resuelve acá.
- Rediseñar las secciones de pedidos, aromas o usuarios del admin.

## Anti-objetivos

- Un producto que muestra un precio de oferta y cobra otro, en cualquier pantalla (tarjeta, detalle, carrito, checkout, pedido).
- Una oferta vencida que siga apareciendo en filtros, home o carrito.
- Tener que correr una migración manual o una tarea programada para que las cosas venzan.

## Enfoques considerados

- **A — Estado calculado en el backend en cada lectura (elegido).** Se eliminan las etiquetas guardadas y se agregan fechas. La API devuelve `isNew`, `onSale` y `finalPrice`. Los filtros usan la misma regla. Vence en el momento exacto y no necesita cron.
- **B — Etiqueta guardada más un cron nocturno.** El cambio es más chico, pero puede quedar hasta un día desfasado y sigue siendo una sola etiqueta. Descartado.
- **C — Calcular solo en el frontend.** Los filtros del catálogo los resuelve el backend y no coincidirían. Descartado.

## Diseño

### Backend (`renacer-backend`)

**Modelo `ProductModel`**
- Se quita el campo `badge` y se elimina el enum `ProductBadge` (con `ddl-auto: update` la columna queda huérfana en la base, lo cual no causa problemas).
- Se agregan:
  - `saleStartsAt: Instant` (nullable): sin valor, la oferta arranca ya.
  - `saleEndsAt: Instant` (nullable): sin valor, la oferta no vence.
  - `newUntil: Instant` (nullable): sin valor, el producto cuenta como nuevo hasta `created_at + 30 días`. Con valor, manda ese valor. Para sacar un producto de novedades se pone una fecha pasada.
- No hace falta migrar datos: con `newUntil` nulo se usa la regla de 30 días, y la oferta depende solo de `salePrice` y las fechas.

**Reglas (una sola implementación, reutilizada)**
- `onSale` = `salePrice != null && salePrice < price && (saleStartsAt == null || saleStartsAt <= now) && (saleEndsAt == null || now < saleEndsAt)`.
- `isNew` = `now < (newUntil ?? created_at + 30d)`.
- `finalPrice` = `onSale ? salePrice : price`.
- `saleStatus` para el admin: `NONE | SCHEDULED | ACTIVE | EXPIRED`.
- Se exponen en el JSON como getters calculados (`@Transient`/`@JsonProperty`): `isNew`, `onSale`, `finalPrice`, `saleStatus`, además de los campos crudos.

**DTO de entrada**: se quita `badge` y se agregan `saleStartsAt`, `saleEndsAt` y `newUntil`. Validaciones:
- `salePrice < price`.
- `saleEndsAt > saleStartsAt` cuando están las dos.
- Responde 400 con un mensaje legible.

**Filtros (`ProductSpecifications`)**
- `NUEVO` y `OFERTA` pasan a ser predicados con fechas, iguales a las reglas de arriba (`now` se calcula una vez por request).
- `minPrice` y `maxPrice` filtran por precio final (`CASE` según la regla de oferta).
- Ordenar por precio sigue usando el precio de lista (limitación conocida).

### Frontend (`renacer-frontend`)

**Tipos**: en `Product` se reemplaza `badge` por `isNew`, `onSale`, `finalPrice`, `saleStatus`, `saleStartsAt`, `saleEndsAt` y `newUntil`. Se elimina `ProductBadge`.

**Mostrar precio**: tarjeta, detalle, JSON-LD y listado admin dejan de calcular la oferta por su cuenta y usan `onSale` y `finalPrice`. El badge del descuento muestra `-X%`. Si `saleEndsAt` existe, el detalle muestra "Oferta válida hasta el dd/mm", y la tarjeta muestra "Termina pronto" si faltan 3 días o menos. NUEVO y oferta pueden aparecer juntos.

**Cobrar bien**:
- `AddToCart` guarda `finalPrice` en el carrito.
- `placeOrder` usa `finalPrice` del producto traído del backend, tanto para los totales como para cada `orderItem.price`.
- El carrito y el checkout refrescan los precios al abrirse con `/api/products/ids`. Si alguno cambió, actualizan el store y avisan con un mensaje ("El precio de X cambió porque terminó su oferta").

**Home**: dos secciones nuevas con el estilo de `FeaturedProducts` (4 productos, `tone="light"`). Cada una se oculta si no hay productos:
- "Ofertas" (`promo=OFERTA`), ubicada antes de "Los más elegidos", con link a `/productos?promo=OFERTA`.
- "Novedades" (`promo=NUEVO`), ubicada después de Intenciones, con link a `/productos?promo=NUEVO`.

**Admin — formulario de producto**, reorganizado en bloques con título:
1. *Información*: nombre, descripción, categoría.
2. *Precio y stock*: precio y stock.
3. *Oferta*: un interruptor "Poner en oferta" despliega el precio de oferta con vista previa en vivo ("-20% · se ve $8.000 en vez de $10.000"), más inicio y fin opcionales (`datetime-local`, hora de Argentina) y un texto de estado ("Activa hasta el 12/12", "Programada desde el 20/12", "Vencida"). Al apagar el interruptor se limpian los tres campos.
4. *Novedad*: muestra el estado ("Se muestra como nuevo hasta el 04/01") con dos acciones: cambiar la fecha o "Quitar de novedades".
5. *Visibilidad*: destacado en la home.
6. *Aromas* e *Imágenes* (sin cambios funcionales).

Los errores de validación aparecen junto a cada campo (precio de oferta mayor o igual al precio, fin anterior al inicio). El botón Guardar dice por qué está deshabilitado (por ejemplo, "Faltan imágenes: mínimo 2").

**Admin — listado de productos**:
- La columna "Etiqueta" pasa a llamarse "Estado" y muestra chips: `Nuevo · hasta 04/01`, `Oferta -20% · hasta 12/12`, `Oferta programada · 20/12`, `Oferta vencida`.
- Los precios usan `formatPrice`.
- Arriba se agregan pestañas Todos / En oferta / Nuevos, que usan el filtro `promo` existente.

## Decisiones tomadas por mí (corregibles)

- La duración por defecto de "nuevo" es 30 días (es la regla actual).
- Las fechas se guardan como `Instant` en UTC. El admin las carga y ve en hora de Argentina.
- "Termina pronto" se muestra cuando faltan 3 días o menos.
- Ubicación de las secciones de la home: Ofertas antes de destacados y Novedades después de Intenciones.
- Que el backend recalcule precios al crear un pedido queda fuera de alcance.

## Para quien implemente

- Nombres exactos de getters y serialización con Lombok (cuidado con `isNew` → `new` en Jackson).
- Estructura interna de los componentes del formulario.
- Orden de despliegue: el backend primero. Los campos nuevos son aditivos y `badge` desaparece, así que el front nuevo debe desplegarse después.
- Verificación: `./mvnw test`/build en el backend y `pnpm build` + `pnpm lint` en el frontend. Además, probar a mano una oferta programada, una activa y una vencida, y un pedido con producto en oferta.
