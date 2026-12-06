# Productos nuevos y en oferta — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que "nuevo" y "en oferta" sean estados calculados por el backend con vencimiento por fecha, que se cobre siempre el precio final, y que el admin y la home los expongan con claridad.

**Architecture:** Una clase pura `ProductPromo` en el backend define las reglas (`isNew`, `onSale`, `finalPrice`, `saleStatus`). La entidad las expone como propiedades JSON calculadas y `ProductSpecifications` aplica las mismas reglas en SQL. El frontend no calcula la oferta por su cuenta: consume `onSale`/`finalPrice`, y solo tiene helpers de presentación (fechas en hora de Argentina, textos de estado).

**Tech Stack:** Spring Boot 3 / Java 21 / JPA Criteria / JUnit 5 + Mockito · Next.js 15 / React 19 / react-hook-form / Zustand / Tailwind v4.

**Spec:** `docs/superpowers/specs/2026-12-05-nuevo-y-oferta-design.md`

## Global Constraints

- Todo texto de UI en español rioplatense (como el resto del sitio).
- "Nuevo" por defecto: `created_at + 30 días`. "Termina pronto": faltan ≤ 3 días.
- Fechas guardadas como `Instant` (UTC). En el admin se cargan y se muestran en `America/Argentina/Buenos_Aires`.
- Formato de fechas en UI: `dd/mm`.
- Frontend: pnpm; sin framework de tests. Se verifica con `pnpm build` y `pnpm lint`.
- Backend: correr tests puntuales con `./mvnw -q test -Dtest=<Clase>` (`RenacerApplicationTests` necesita base de datos y no se usa).
- Ramas: backend `feat/nuevo-y-oferta` desde `feat/catalog-filters` (ahí viven los filtros `promo`, que no están en `master`). Frontend `feat/nuevo-y-oferta` desde `fix/home-sort-403` (contiene el último cambio de la home). **Nunca stagear** el cambio local de `components/homeComponents/Carrousel.tsx`.
- Desplegar el backend antes que el frontend.

## Review Focus

1. **Oferta con `salePrice` ≥ `price`:** no cuenta como oferta en ningún lado (ni en el JSON ni en el filtro), y el backend la rechaza al guardar con un 400 legible. → tests en Task 1 y Task 2.
2. **Límite exacto de fechas:** con `now == saleEndsAt` la oferta ya terminó, y con `now == saleStartsAt` ya empezó. Lo mismo vale para `newUntil`. → tests en Task 1.
3. **Carrito viejo en localStorage** (precio guardado antes de que venciera la oferta): al abrir carrito/checkout se corrige el precio y se avisa, y el pedido cobra `finalPrice`. → Task 6, verificación manual.
4. **Desmarcar "Poner en oferta" en un producto que tenía oferta:** se envían `salePrice`, `saleStartsAt` y `saleEndsAt` como `null`, y la oferta desaparece. → Task 7, verificación manual.
5. **Zona horaria:** una oferta cargada "hasta 12/12 23:59" en el admin vence a las 23:59 de Argentina (02:59Z del 13/12), no en UTC. → Task 5 (helpers) y verificación manual en Task 7.

---

## Backend (`/home/graso/projects/renacer/renacer-backend`)

### Task 1: Reglas de promo puras y modelo

**Files:**
- Create: `src/main/java/com/renacer/renacer/app/products/models/ProductPromo.java`
- Create: `src/main/java/com/renacer/renacer/app/products/models/SaleStatus.java`
- Modify: `src/main/java/com/renacer/renacer/app/products/models/ProductModel.java`
- Delete: `src/main/java/com/renacer/renacer/app/products/models/ProductBadge.java`
- Test: `src/test/java/com/renacer/renacer/app/products/models/ProductPromoTest.java`

**Interfaces:**
- Produces:
  - `enum SaleStatus { NONE, SCHEDULED, ACTIVE, EXPIRED }`
  - `final class ProductPromo` con `static final Duration NEW_DURATION = Duration.ofDays(30)` y métodos estáticos:
    - `boolean onSale(Double price, Double salePrice, Instant startsAt, Instant endsAt, Instant now)`
    - `SaleStatus saleStatus(Double price, Double salePrice, Instant startsAt, Instant endsAt, Instant now)`. Devuelve `NONE` si `salePrice` es nulo o ≥ `price`; `SCHEDULED` si `now < startsAt`; `EXPIRED` si `now >= endsAt`; si no, `ACTIVE`.
    - `boolean isNew(Instant createdAt, Instant newUntil, Instant now)`. Usa `newUntil` si no es nulo, si no `createdAt + NEW_DURATION`. Si ambos son nulos devuelve `true` (producto recién creado).
    - `double finalPrice(Double price, Double salePrice, Instant startsAt, Instant endsAt, Instant now)`
  - `ProductModel`: sin `badge`. Campos nuevos `Instant saleStartsAt`, `Instant saleEndsAt`, `Instant newUntil`. Getters calculados (`@Transient` + `@JsonProperty`, con `Instant.now()`), que serializan exactamente como `"isNew"`, `"onSale"`, `"finalPrice"`, `"saleStatus"`.

- [ ] **Step 1: Write the failing tests** en `ProductPromoTest`, con `now = Instant.parse("2026-12-10T12:00:00Z")`:
  - `sinPrecioDeOfertaNoHayOferta`: `saleStatus(100.0, null, null, null, now) == NONE` y `finalPrice(...) == 100.0`.
  - `precioDeOfertaMayorOIgualNoEsOferta`: `saleStatus(100.0, 100.0, …) == NONE` y `saleStatus(100.0, 120.0, …) == NONE`.
  - `ofertaSinFechasEstaActiva`: `saleStatus(100.0, 80.0, null, null, now) == ACTIVE`, `onSale == true`, `finalPrice == 80.0`.
  - `ofertaProgramada`: con `startsAt = now.plusSeconds(1)` → `SCHEDULED`, `finalPrice == 100.0`.
  - `ofertaEmpiezaJustoAhora`: con `startsAt = now` → `ACTIVE`.
  - `ofertaVenceJustoAhora`: con `endsAt = now` → `EXPIRED`, `finalPrice == 100.0`.
  - `nuevoPorDefecto30Dias`: `isNew(now.minus(29, DAYS), null, now) == true` y `isNew(now.minus(30, DAYS), null, now) == false`.
  - `newUntilManda`: `isNew(now.minus(365, DAYS), now.plusSeconds(1), now) == true` y `isNew(now, now, now) == false`.

- [ ] **Step 2: Run test to verify it fails**
Run: `./mvnw -q test -Dtest=ProductPromoTest`
Expected: falla de compilación (`ProductPromo` no existe).

- [ ] **Step 3: Implementar `SaleStatus`, `ProductPromo` y los cambios de `ProductModel`.** `created_at` sigue siendo `Date`: convertir con `toInstant()`. Para los getters calculados, usar nombres que Lombok y Jackson no pisen. Por ejemplo, `@JsonProperty("isNew") public boolean computeIsNew()` no sirve porque Jackson no lo toma como getter. Usar `@JsonProperty("isNew") @Transient public boolean getIsNew()`, y lo mismo con `getOnSale`, `getFinalPrice` y `getSaleStatus`. Borrar `ProductBadge.java`.

- [ ] **Step 4: Run test to verify it passes**
Run: `./mvnw -q test -Dtest=ProductPromoTest`
Expected: PASS. (La compilación del resto falla hasta Task 2. Si molesta, hacer Task 1 y 2 antes de commitear.)

- [ ] **Step 5: Commit** junto con Task 2 (el proyecto no compila sin quitar los usos de `badge`).

### Task 2: DTO, validación, servicio y filtros

**Files:**
- Modify: `src/main/java/com/renacer/renacer/app/products/models/ProductModelInputDTO.java`
- Modify: `src/main/java/com/renacer/renacer/app/products/services/ProductService.java` (`saveProduct`, `updateProduct`; borrar `deriveBadge` e `isWithinDays`)
- Modify: `src/main/java/com/renacer/renacer/app/products/filters/ProductSpecifications.java` (`promoPredicate`, `minPrice`/`maxPrice`)
- Modify: `src/main/java/com/renacer/renacer/app/products/filters/Promo.java` (solo javadoc)
- Create: `src/main/java/com/renacer/renacer/error/exceptions/BadRequestException.java` + handler en `GlobalExceptionHandler` (400, mismo formato de cuerpo que `NotFoundException`)
- Test: `src/test/java/com/renacer/renacer/app/products/services/ProductServiceTest.java`

**Interfaces:**
- Consumes: `ProductPromo`, campos nuevos de `ProductModel` (Task 1).
- Produces:
  - JSON de entrada con `saleStartsAt`, `saleEndsAt` y `newUntil` como strings ISO-8601 (`"2026-12-13T02:59:00Z"`) o `null`. `badge` ya no existe (si llega, se ignora: verificar `FAIL_ON_UNKNOWN_PROPERTIES`; Spring lo desactiva por defecto).
  - Errores 400 con los mensajes: `"El precio de oferta debe ser menor al precio"` y `"La fecha de fin de la oferta debe ser posterior a la de inicio"`.
  - Filtro `promo=NUEVO`: `(newUntil IS NOT NULL AND newUntil > now) OR (newUntil IS NULL AND created_at > now - 30d)`.
  - Filtro `promo=OFERTA`: `salePrice IS NOT NULL AND salePrice < price AND (saleStartsAt IS NULL OR saleStartsAt <= now) AND (saleEndsAt IS NULL OR saleEndsAt > now)`.
  - `minPrice`/`maxPrice` comparan contra `CASE WHEN <regla OFERTA> THEN salePrice ELSE price END`.

- [ ] **Step 1: Write the failing tests** en `ProductServiceTest` (Mockito, mismo estilo que `FragranceServiceTest`, con `CloudinaryService` y repositorios mockeados):
  - `rechazaPrecioDeOfertaMayorOIgual`: `saveProduct` con `price=100`, `salePrice=100` lanza `BadRequestException` con el mensaje de arriba, y `productRepository.save` nunca se llama.
  - `rechazaFinAnteriorAlInicio`: `updateProduct` con `saleStartsAt=2026-12-10T00:00Z`, `saleEndsAt=2026-12-09T00:00Z` lanza `BadRequestException`.
  - `guardaFechasDeOferta`: `updateProduct` con fechas válidas guarda un `ProductModel` con esos tres `Instant` (capturar con `ArgumentCaptor`).
  - `limpiaOferta`: `updateProduct` con `salePrice=null` y fechas nulas deja los tres campos en `null` aunque el producto los tuviera.

- [ ] **Step 2: Run** `./mvnw -q test -Dtest=ProductServiceTest`. Expected: FAIL.

- [ ] **Step 3: Implementar.** Validar en un método privado `validatePromo(ProductModelInputDTO)` que se llama al principio de `saveProduct`/`updateProduct`, antes de subir imágenes. En `ProductSpecifications`, calcular `Instant now = Instant.now()` una vez por `from(...)`. `created_at` es `Date`, así que comparar contra `Date.from(now.minus(ProductPromo.NEW_DURATION))`.

- [ ] **Step 4: Run** `./mvnw -q test -Dtest='ProductPromoTest,ProductServiceTest,ProductSearchEngineTest'` y `./mvnw -q compile`. Expected: PASS / compila.

- [ ] **Step 5: Verificación manual contra una base de desarrollo** (si la hay): crear un producto con oferta vencida y otro con oferta activa. `GET /api/products/paginated?promo=OFERTA` devuelve solo el activo, y `GET /api/products/slug/{slug}` trae `"isNew"`, `"onSale"`, `"finalPrice"` y `"saleStatus"`. Si no hay base local, avisar y dejarlo para el deploy.

- [ ] **Step 6: Commit**
```bash
git add -A src/main/java/com/renacer/renacer/app/products src/main/java/com/renacer/renacer/error src/test/java/com/renacer/renacer/app/products
git commit -m "feat(products): nuevo y oferta calculados con fechas de vigencia"
```

---

## Frontend (`/home/graso/projects/renacer/renacer-frontend`)

### Task 3: Tipos y helpers de promo

**Files:**
- Modify: `types/product.ts`
- Create: `lib/productPromo.ts`

**Interfaces:**
- Produces:
  - En `Product`: se quita `badge` y se agregan `isNew: boolean`, `onSale: boolean`, `finalPrice: number`, `saleStatus: SaleStatus`, `saleStartsAt?: string | null`, `saleEndsAt?: string | null`, `newUntil?: string | null`. Se exporta `type SaleStatus = "NONE" | "SCHEDULED" | "ACTIVE" | "EXPIRED"`. Se quita `ProductBadge`.
  - `lib/productPromo.ts`:
    - `const AR_TZ = "America/Argentina/Buenos_Aires"`
    - `discountPercent(p: Pick<Product,"price"|"finalPrice">): number`. Redondeado; 0 si no hay descuento.
    - `formatShortDate(iso: string): string`. Devuelve `dd/mm` en `AR_TZ`.
    - `endsSoon(iso: string | null | undefined, now?: Date): boolean`. True si faltan ≤ 3 días y no venció.
    - `isoToArLocalInput(iso: string | null | undefined): string`. Pasa un ISO a `"YYYY-MM-DDTHH:mm"` en hora AR, para `<input type="datetime-local">`.
    - `arLocalInputToIso(local: string): string | null`. Interpreta el valor del input como hora AR (UTC-3 fijo; Argentina no tiene horario de verano) y devuelve ISO UTC. `""` → `null`.
    - `defaultNewUntil(createdAt?: string): string`. Devuelve ISO de `createdAt + 30d`, o de ahora + 30d si no viene.

- [ ] **Step 1: Implementar** tipos y helpers.
- [ ] **Step 2: Comprobar los helpers de fecha** con un script descartable en el scratchpad (`node --experimental-strip-types`): `arLocalInputToIso("2026-12-12T23:59") === "2026-12-13T02:59:00.000Z"`, `isoToArLocalInput("2026-12-13T02:59:00Z") === "2026-12-12T23:59"`, `formatShortDate("2026-12-13T02:59:00Z") === "12/12"`.
- [ ] **Step 3: Run** `pnpm build`. Expected: errores de tipo en los usos de `badge`. Es esperado, se resuelven en las Tasks 4 a 8. **No commitear hasta que compile.** Hacer Task 3 y 4 juntas y commitear al final de Task 4.

### Task 4: Mostrar precio y estado en tienda

**Files:**
- Modify: `components/productComponents/ProductGridItem.tsx`
- Modify: `app/producto/[slug]/page.tsx` (badges, bloque de precio, JSON-LD `price`)

**Interfaces:**
- Consumes: `Product.onSale`, `finalPrice`, `isNew`, `saleEndsAt`; `discountPercent`, `formatShortDate`, `endsSoon` (Task 3).

- [ ] **Step 1: Tarjeta.** Quitar los cálculos locales de `hasSale` y `discount`. Si no está agotado, mostrar `-{discountPercent}%` (terracotta) si `onSale` y `NUEVO` (amber) si `isNew`; pueden aparecer los dos. Debajo del precio, si `onSale && endsSoon(saleEndsAt)`, agregar el texto chico "Termina pronto". El precio mostrado es `finalPrice`, y el tachado es `price` cuando `onSale`.
- [ ] **Step 2: Detalle.** Mismos badges. Precio `finalPrice` con `price` tachado. Si `onSale && saleEndsAt`, mostrar "Oferta válida hasta el {formatShortDate}". JSON-LD `price: product.finalPrice`, y `priceValidUntil` igual a `saleEndsAt` cuando hay oferta con fin.
- [ ] **Step 3: Run** `pnpm lint` (solo deben quedar errores en archivos de tasks siguientes).
- [ ] **Step 4: Commit** tipos, helpers y tienda cuando `pnpm build` pase. Si todavía falla por el admin o la home, seguir con las Tasks 5 a 8 y commitear por task después de que compile la primera vez.

### Task 5: Cobrar el precio final (orden)

**Files:**
- Modify: `actions/order/placeOrder.ts:64,84`
- Modify: `components/productComponents/AddToCart.tsx` (precio que se guarda en el carrito)

**Interfaces:**
- Consumes: `Product.finalPrice`.

- [ ] **Step 1:** En `placeOrder`, usar `product.finalPrice` en el subtotal y en `orderItems[].price`. Ajustar la interfaz local `Product` del archivo (agregar `finalPrice: number`).
- [ ] **Step 2:** En `AddToCart`, guardar `price: product.finalPrice`.
- [ ] **Step 3: Run** `pnpm build`. Expected: los errores restantes son solo de admin/home.
- [ ] **Step 4: Commit** `fix(checkout): cobrar el precio de oferta vigente`.

### Task 6: Refrescar precios del carrito

**Files:**
- Create: `actions/products/getCartPrices.ts`
- Modify: `services/stores/cart.ts`
- Create: `components/cartComponents/CartPriceSync.tsx`
- Modify: `app/cart/page.tsx`, `app/checkout/page.tsx` (montar `<CartPriceSync />` arriba del listado)

**Interfaces:**
- Produces:
  - `getCartPrices(ids: string[]): Promise<{ ok: boolean; prices: Record<string, number> }>`. Server action: `GET ${BACKEND_URL}/api/products/ids?ids=…` → `{ [id]: finalPrice }`.
  - En el store: `syncPrices: (prices: Record<string, number>) => string[]`. Actualiza `price` de cada ítem cuyo `id` esté en `prices` y tenga otro valor, y devuelve los `name` cambiados (sin repetir).
  - `CartPriceSync` (client): al montar, llama `getCartPrices` con los ids del carrito y luego `syncPrices`. Si cambió algo, muestra un aviso `role="status"`: "El precio de {nombres} se actualizó." (por ejemplo, porque terminó su oferta).

- [ ] **Step 1: Implementar** la action, `syncPrices` y el componente.
- [ ] **Step 2: Verificación manual:** en DevTools, editar el `price` de un ítem en `localStorage["cart"]` y recargar `/cart`. El precio vuelve al real y aparece el aviso.
- [ ] **Step 3: Commit** `feat(cart): actualizar precios al abrir carrito y checkout`.

### Task 7: Formulario de producto del admin

**Files:**
- Modify: `components/adminComponents/productsComponents/ProductForm.tsx`
- Create: `components/adminComponents/productsComponents/FormSection.tsx` (título + descripción + contenido)
- Create: `components/adminComponents/productsComponents/SaleFields.tsx`
- Create: `components/adminComponents/productsComponents/NewFields.tsx`
- Modify: `app/admin/producto/[slug]/page.tsx` (usar `Product` de `@/types/product` en vez de la interfaz local)

**Interfaces:**
- Consumes: helpers de Task 3; `Product` (Task 3).
- Produces: un payload enviado a `createProduct`/`updateProduct` con `salePrice: number | null`, `saleStartsAt: string | null`, `saleEndsAt: string | null`, `newUntil: string | null` (ISO UTC) y sin `badge`.
- `FormValues` agrega `onSaleEnabled: boolean`, `saleStartsAt: string` y `saleEndsAt: string` (valores de `datetime-local`), y `newUntil: string` (`datetime-local`). Se quita `badge`.

- [ ] **Step 1: Estructura** con bloques `FormSection` en este orden y con estos títulos: "Información" (nombre, descripción, categoría), "Precio y stock", "Oferta", "Novedad", "Visibilidad" (destacado), "Aromas", "Imágenes". En desktop, las imágenes siguen en la columna derecha.
- [ ] **Step 2: `SaleFields`:**
  - Interruptor "Poner en oferta" (`onSaleEnabled`, inicia en `true` si el producto tiene `salePrice`).
  - Encendido: muestra "Precio de oferta" (requerido, `< precio`; error "Tiene que ser menor al precio ($X)"), "Empieza" y "Termina" (opcionales; error "Tiene que ser posterior al inicio"), y la vista previa en vivo "-{n}% · se ve {formatPrice(oferta)} en vez de {formatPrice(precio)}".
  - Estado según `saleStatus` del producto guardado: "Activa hasta el dd/mm" / "Activa, sin vencimiento" / "Programada desde el dd/mm" / "Vencida el dd/mm".
  - Apagado: al enviar, los tres campos van como `null`.
- [ ] **Step 3: `NewFields`:**
  - Texto de estado: "Se muestra como nuevo hasta el dd/mm", o "No se muestra como nuevo" si venció.
  - Input "Nuevo hasta" (`datetime-local`). Por defecto usa `newUntil` del producto o `defaultNewUntil(created_at)`.
  - Botón secundario "Quitar de novedades", que carga la fecha/hora actual.
  - Al enviar: `arLocalInputToIso(newUntil)`.
- [ ] **Step 4: Guardar.** Debajo del botón deshabilitado, mostrar el motivo: "Faltan imágenes: mínimo 2" o "Revisá los campos marcados". Si la respuesta es un error 400, mostrar el mensaje que devuelve el backend (si `createProduct`/`updateProduct` no lo devuelven, agregar `message` a su retorno).
- [ ] **Step 5: Run** `pnpm build && pnpm lint`.
- [ ] **Step 6: Verificación manual** (`pnpm dev`, usuario admin): crear oferta "hasta 12/12 23:59" y confirmar en la respuesta del backend `saleEndsAt = 2026-12-13T02:59:00Z`; desmarcar "Poner en oferta" y confirmar que la tarjeta en la tienda deja de mostrar oferta; "Quitar de novedades" saca el badge NUEVO.
- [ ] **Step 7: Commit** `feat(admin): formulario de producto por secciones con oferta programable`.

### Task 8: Listado de productos del admin

**Files:**
- Modify: `app/admin/productos/page.tsx`
- Modify: `actions/products/getPaginatedProducts.ts` (aceptar `promo?: Promo`) o usar `getProducts` si ya resuelve paginado con filtros. Elegir uno y no duplicar.
- Create: `components/adminComponents/productsComponents/PromoStatusChips.tsx`

**Interfaces:**
- Consumes: `Product` (Task 3), `formatShortDate`, `discountPercent`, `formatPrice`.
- Produces: `PromoStatusChips({ product }: { product: Product })`.

- [ ] **Step 1: Pestañas** "Todos / En oferta / Nuevos" arriba de la tabla. Son `Link`s a `?promo=OFERTA` / `?promo=NUEVO` con `aria-current="page"` en la activa, y la paginación conserva el `promo`.
- [ ] **Step 2: Columna "Estado"** (reemplaza "Etiqueta") con `PromoStatusChips`: `Nuevo · hasta dd/mm`, `Oferta -n% · hasta dd/mm` (o `Oferta -n%` sin fin), `Oferta programada · dd/mm`, `Oferta vencida`. Si no hay ninguno, `—`.
- [ ] **Step 3: Precios** con `formatPrice`: `finalPrice`, más `price` tachado si hay oferta. Quitar la interfaz local `Product` del archivo y usar la de `@/types/product`.
- [ ] **Step 4: Run** `pnpm build && pnpm lint`.
- [ ] **Step 5: Commit** `feat(admin): estado de oferta y novedad en el listado de productos`.

### Task 9: Secciones de Ofertas y Novedades en la home

**Files:**
- Create: `components/homeComponents/PromoProducts.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `getProducts({ promo: [promo], size: 4, page: 0 })` (`actions/products/getProducts.ts`), `ProductGrid`, `SectionHeading`.
- Produces: `PromoProducts({ promo }: { promo: Promo })`. Server component que devuelve `null` si no hay productos.

- [ ] **Step 1: Implementar** con el mismo layout que `FeaturedProducts` (`tone="light"`, `grid-cols-2 lg:grid-cols-4`). Textos:
  - `OFERTA`: eyebrow "Ofertas", título "Precios especiales por tiempo limitado", link "Ver todas las ofertas" → `/productos?promo=OFERTA`.
  - `NUEVO`: eyebrow "Novedades", título "Recién salidas del taller", link "Ver novedades" → `/productos?promo=NUEVO`.
- [ ] **Step 2:** En `app/page.tsx`, dentro del primer bloque `dawn-theme`: `<Categories /> <Intentions /> <PromoProducts promo="NUEVO" /> <PromoProducts promo="OFERTA" /> <FeaturedProducts />`. La home tiene `revalidate = 3600`, así que una oferta puede seguir visible hasta una hora después de vencida en la home, aunque el precio cobrado siempre es el correcto. Bajar a `revalidate = 600`.
- [ ] **Step 3: Run** `pnpm build && pnpm lint`. Expected: build y lint limpios.
- [ ] **Step 4: Commit** `feat(home): secciones de ofertas y novedades`.

### Task 10: Verificación final

- [ ] **Step 1:** Backend: `./mvnw -q test -Dtest='ProductPromoTest,ProductServiceTest,ProductSearchEngineTest,FragranceServiceTest'` en verde.
- [ ] **Step 2:** Frontend: `pnpm build` y `pnpm lint` en verde.
- [ ] **Step 3:** Recorrido manual con Playwright o en el navegador:
  - Producto en oferta activa: la tarjeta, el detalle, el carrito, el checkout y el pedido creado muestran el mismo precio final.
  - Una oferta programada no aparece en `/productos?promo=OFERTA`.
  - Un producto puede mostrar NUEVO y -n% a la vez.
- [ ] **Step 4:** Revisar que `git status` no incluya `Carrousel.tsx` en ningún commit.
