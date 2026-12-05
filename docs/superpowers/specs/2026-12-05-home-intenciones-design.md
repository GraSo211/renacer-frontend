# Portada "De la noche a la luz" — diseño

Fecha: 2026-12-05 · Repos: `renacer-frontend` (Next.js 15) y `renacer-backend` (Spring Boot, `/home/graso/projects/renacer/renacer-backend`).

## Intención

La gente llega a la web desde Instagram o por recomendación. Ya conoce la marca y viene con curiosidad. Al entrar, la portada tiene que **sorprender visualmente** y **dar ganas de ver los productos**.

Hoy el hero cumple con eso, pero de ahí para abajo la página se vuelve una tienda genérica. Tiene íconos y frases que no dicen nada propio ("Calidad premium"), dos grillas de productos casi iguales, testimonios inventados y un banner "-15%" que no lleva a ninguna oferta real. Además se perdió lo que define a Renacer en Instagram.

Qué es Renacer, según su Instagram (@renacer.velasyaromas):

- **Producto:** velas de soja personalizadas, "hechas con luz e intención", hechas a mano en Córdoba Capital, con envíos a todo el país.
- **Concepto central:** la **vela intencionada**. Cada aroma tiene un propósito. Por ejemplo, Naranja y Pimienta es motivación, enfoque y acción; Aura Dulce (vainilla y coco) es calma, amor propio y "volver a vos".
- **Tono:** íntimo, espiritual y cálido. "Renacer para volver a vos", "No es solo una vela, es un instante para vos", "Todo renacer comienza con un momento de calma".
- **Para qué compran:** para uno mismo (ritual, autocuidado, intencionar la semana) y para regalar ("regalar una vela es un gesto lleno de simbolismo").
- **Estética:** fotos cálidas en casa, tonos crema y ámbar, etiquetas negras con logo dorado de loto y luna, letra manuscrita.

## Objetivos

1. **Llevar la calidez de Instagram a la portada sin perder el hero.** La página empieza de noche, en el hero oscuro con la vela encendida, y "amanece" hacia tonos crema y ámbar al hacer scroll. Ese paso es la metáfora de *renacer*.
2. **Contar la marca con hechos concretos:** cera de soja, hecho a mano en Córdoba, envíos a todo el país.
3. **Ofrecer "elegí tu intención" como camino rápido a los productos.** Cada intención se asocia a un aroma y lleva a la tienda filtrada.
4. **Invitar a personalizar una vela**, para uno o para regalar.
5. **Mostrar solo cosas reales:** testimonios reales y ofertas reales.
6. **Que la vendedora administre las intenciones desde el panel**, sin tocar código.

## Fuera de alcance

- **El armador de velas personalizadas** (envase, tamaño, precio, stock por envase). Es un proyecto aparte y va segundo. Mientras tanto, el botón de personalizar abre WhatsApp.
- **El estado "rechazado" de los pedidos.** Proyecto aparte, va tercero.
- **Rediseñar el resto de la tienda** (`/productos`, ficha, carrito, etc.). Siguen oscuras.
- **Cambios en el hero**, salvo el texto gigante de fondo (ver sección 1).

## Lo que no puede pasar

- **Que la portada muestre algo falso:** testimonios inventados, descuentos inexistentes o intenciones sin productos detrás.
- **Que el cambio del oscuro al crema se vea como un corte brusco o un error.** Tiene que sentirse como un amanecer.
- **Que una intención lleve a una tienda vacía.**
- **Que se rompa el hero.** Tiene que verse igual en móvil, en tablet (vertical y horizontal) y en escritorio; ver el trabajo reciente con las variantes `wide` / `tablet` en `app/globals.css`.

## Restricciones

- **UI en español.**
- **Tema oscuro global:** `body` lleva la clase `home-theme` (en `app/layout.tsx`), que redefine los tokens `cream-*`, `ink`, `brown-*`, etc. a tonos **oscuros** (`app/globals.css:76`). Las secciones cálidas no pueden usar esos tokens tal cual. Hace falta un ámbito propio (por ejemplo una clase `.dawn-theme` en el contenedor de esas secciones) que devuelva los valores claros originales del `@theme`. **Ojo:** eso no alcanza para las tarjetas de producto, porque `ProductGridItem.tsx` tiene colores oscuros fijos (`bg-[#151b17]`, `text-white`, `text-amber-300`). *Decisión tomada al escribir el diseño:* sumar a `ProductGrid` / `ProductGridItem` una variante opcional (por ejemplo `tone="light"`: fondo `#fffaf2`, texto `#2b211a`, precio `#9b6b2f`) que solo usa la portada. El resto del sitio queda igual, sin duplicar la lógica de favoritos, badges y precio de oferta. `Newsletter.tsx` se usa solo en la portada, así que se reestiliza directamente.
- **El backend es externo al frontend:** los datos se piden por *server actions* en `actions/`. La base es PostgreSQL con `ddl-auto: update`, así que una columna nueva se crea sola al desplegar.
- **Imágenes:** solo de `res.cloudinary.com` o de `/public`.
- **No hay tests en el frontend.** Se verifica con `pnpm build` y `pnpm lint`, más capturas en 390, 768, 1024×1366, 1024×768 y 1440 de ancho.

## Enfoques considerados (de dónde salen las intenciones)

- **A · Lista fija en el código del frontend.** Es rápido y no toca el backend, pero cada cambio requiere programar y desplegar. Descartado: la vendedora quiere manejarlo ella.
- **B · Campo `intention` en cada aroma, editable desde el panel.** ✅ **Elegido.** La vendedora lo maneja igual que el resto de los aromas, y es la misma lógica que va a tener el armador (catálogo administrable). El costo es un cambio chico en el backend.
- **C · Reusar la `description` del aroma.** Descartado: hoy esa descripción son notas olfativas ("Cítrico y picante…") y se muestra en `/aromas`, así que mezclaría las dos cosas.

## Diseño

### Recorrido de la portada (aprobado tal cual)

1. **Hero.** Se mantiene como está (`components/homeComponents/Carrousel.tsx`). Único cambio: el texto gigante de fondo (`marquee` de cada escena) pasa a español, por ejemplo "Ámbar Dorado" en lugar de "Golden Amber".
2. **"Hechas con luz e intención"** (reemplaza los tres `Cartel`). Es la transición: un degradé del fondo oscuro del hero a crema. Encima, un título en letra manuscrita y tres hechos: **Cera de soja** (combustión limpia y lenta), **Hechas a mano** (en Córdoba, una por una) y **Envíos a todo el país**.
3. **"¿Qué querés atraer hoy?"** (nueva; reemplaza la sección "Categorías" envase/molde). Una tarjeta por aroma que tenga `intention` cargada. Cada tarjeta muestra la intención como título, el nombre del aroma y su imagen, y enlaza a `/productos?fragranceId={id}` (el filtro ya existe en `app/productos/page.tsx`). Si ningún aroma tiene intención, la sección no se muestra. *Decisión tomada al escribir el diseño:* para no llevar a una tienda vacía, la portada muestra solo los aromas con intención que tengan **al menos un producto** asociado. Se verifica en el frontend con el filtro existente (`fragranceId`, tamaño 1), dentro del `revalidate` de la página; no hace falta un endpoint nuevo. Un aroma cuyos productos están todos agotados igual se muestra, porque la tienda no queda vacía. En el panel, el texto de ayuda del campo aclara que la intención aparece en la portada solo si el aroma tiene productos.
4. **"Los más elegidos"** (unifica "Destacados" y "Novedades"). Una sola grilla de productos destacados, con `getFeaturedProducts`. Las ofertas reales se ven con el badge `OFERTA` y el `salePrice` que la grilla ya soporta. Termina con un botón a la tienda.
5. **"Regalá luz con tus palabras"** (nueva). Bloque oscuro con detalles dorados, como las etiquetas. Explica que se puede elegir envase, tamaño, aroma, color y una frase o un nombre para la etiqueta, con una muestra visual de etiqueta ("Para Sofi — que nunca te falte la luz"). El botón "Armá tu vela" abre WhatsApp (`wa.me/549…`, número de la bio: 351 223-7436) con un mensaje ya escrito, hasta que exista el armador.
6. **"Lo que nos cuentan"** (reemplaza `Testimonials`). Solo mensajes reales, escritos en una lista en el código y firmados con **primer nombre y ciudad**. Si no se conoce el nombre, se firma con el origen. Sin estrellas ni nombres inventados. Contenido inicial (3 mensajes):
   - "¡Amé mi vela! Fragancia espectacular que da calidez a mi lugar de relajación." — Desde Córdoba
   - "Las fragancias de estas velitas son un mimo 🌠" — Desde Córdoba
   - "Lloré, no sé por qué lloré, pero gracias." — Desde Instagram

   No se inventan testimonios para completar: la sección se diseña para verse bien con 3 y crecer cuando haya más. Si la lista queda vacía, la sección no se muestra.
7. **Newsletter.** Se mantiene, con colores cálidos.

**Sale de la portada:** la cita parallax con imagen de fondo, "Categorías", la segunda grilla ("Novedades") y `PromoBanner` ("-15%").

### Estilo

Basado en el boceto aprobado "C · De la noche a la luz":

- **Paleta clara:** fondo crema/beige (`#f6efe4`, `#fbf6ee`, `#efe2cf`), texto marrón oscuro (`#2b211a`), acento ámbar (`#9b6b2f` y similares), bloques negros con dorado (`#1a1512` / `#e6c77e`).
- **Tipografías:** Playfair para títulos, como hoy. Se suma una **letra manuscrita** solo para frases de marca, cargada con `next/font/google`, igual que Montserrat y Playfair en `app/layout.tsx`.
- **Bocetos de referencia:** `.superpowers/brainstorm/*/content/estilo-visual-v2.html` y `estructura.html`.

### Backend: campo `intention`

- **Modelo:** `FragranceModel` suma `String intention`, **opcional** (puede ser nulo o vacío) y con un largo máximo razonable (≈120 caracteres).
- **DTO y servicio:** `FragranceModelInputDTO` acepta `intention`, y `FragranceService` lo guarda al crear y al actualizar.
- **API:** los endpoints existentes de `/api/fragrances` devuelven el campo nuevo sin cambiar de forma.

### Frontend: panel y datos

- **Tipo:** `types/product.ts` suma `intention?: string | null` a `Fragrance`.
- **Panel:** `components/adminComponents/fragrancesComponents/FragranceForm.tsx` suma el campo "Intención", opcional, con un texto de ayuda: "Se muestra en la portada, p. ej. *Calma · para volver a vos*".
- **Acciones:** `actions/fragrances/createFragrance.ts` y `updateFragrance.ts` envían el campo.

## Lo que queda a criterio de quien lo construya

- **Componentes:** nombres y división, siguiendo el patrón de `components/homeComponents/`.
- **Transición oscuro → crema:** el degradé exacto y su alto. La regla es que se sienta como un amanecer, no como un corte.
- **Tarjetas de intención:** el diseño exacto, la cantidad máxima y qué hacer si hay muchas (grilla o scroll horizontal).
- **Texto de las frases:** el texto exacto de cada frase y del mensaje prellenado de WhatsApp, en el tono de Instagram y en español rioplatense ("elegí", "volvé a vos").
- **Tamaños de pantalla:** cómo se adapta cada sección a móvil, tablet y escritorio.
