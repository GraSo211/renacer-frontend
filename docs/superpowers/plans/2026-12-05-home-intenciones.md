# Portada "De la noche a la luz" — plan de implementación

> **Para agentes:** SUB-SKILL REQUERIDA: usar superpowers:subagent-driven-development (recomendado) o superpowers:executing-plans para ejecutar este plan tarea por tarea. Los pasos usan checkboxes (`- [ ]`) para el seguimiento.

**Objetivo:** rehacer la portada de Renacer. El hero oscuro se mantiene y, al bajar, la página "amanece" a tonos crema y ámbar, con intenciones editables desde el panel, testimonios reales y una invitación a personalizar.

**Arquitectura:**
- **Backend:** la tabla de aromas suma una columna opcional `intention`.
- **Panel:** el formulario de aromas la edita.
- **Portada:** las secciones nuevas viven en `components/homeComponents/`. Las que van sobre crema quedan dentro de un contenedor `.dawn-theme`, que devuelve los tokens de color claros. Las tarjetas de producto ganan una variante `tone="light"` que solo usa la portada.

**Stack:**
- **Backend:** Spring Boot 3.4 con JPA y PostgreSQL (`ddl-auto: update`), Lombok, JUnit 5 y Mockito.
- **Frontend:** Next.js 15 (App Router) con React 19, Tailwind v4 (CSS-first) y `next/font/google`.

**Diseño:** `docs/superpowers/specs/2026-12-05-home-intenciones-design.md`

## Restricciones globales

- **Idioma:** todo el texto de la interfaz va en español rioplatense ("elegí", "volvé a vos").
- **Pruebas del frontend:** no hay suite de tests y **no se agrega framework de tests**. Cada tarea del frontend se verifica con `pnpm lint` y `npx tsc --noEmit`, y la última también con `pnpm build` y capturas.
- **Pruebas del backend:** se usa `./mvnw` desde `/home/graso/projects/renacer/renacer-backend`. No hay `mvn` global. Los tests nuevos son unitarios con Mockito, **sin** `@SpringBootTest` (necesitaría base de datos).
- **Ramas:** en el backend, `feat/fragrance-intention`, creada desde `master`. En el frontend se trabaja en la rama actual `feat/hero-escenas`, **sin tocar** los cambios sin commitear que ya existen. Se agregan solo los archivos de cada tarea con `git add <rutas>`.
- **Imágenes:** solo de `res.cloudinary.com` o de `/public`.
- **Tema oscuro:** `home-theme` en `body` vuelve oscuros los tokens `cream-*`, `ink`, `brown-*`, `terracotta-*` y `sage-*` (`app/globals.css:76`). Sobre crema hay que usar `.dawn-theme` (Tarea 3) o colores literales.
- **Paleta cálida (del diseño):**

  | Uso | Color |
  |---|---|
  | Fondos | `#f6efe4`, `#fbf6ee`, `#efe2cf` |
  | Texto | `#2b211a` |
  | Acento | `#9b6b2f` |
  | Bloque oscuro | `#1a1512` |
  | Dorado | `#e6c77e` / `#e9b44c` |
  | Tarjeta clara | `#fffaf2` |

- **WhatsApp:** `https://wa.me/5493512237436`.
- **Límite de la intención:** 120 caracteres como máximo.

## Puntos para revisar

1. **Backend viejo sin `intention`** (el frontend se despliega antes): la sección de intenciones no aparece y nada se rompe. Lo cubre la Tarea 6, paso 1.
2. **Intención con solo espacios** (`"   "`): se trata como vacía, tanto en el backend como en el frontend. Lo cubren la Tarea 1 (test) y la Tarea 6 (filtro con `trim`).
3. **Aroma con intención pero sin productos**, o con `/api/products/paginated` respondiendo 404: no aparece en la portada. Lo cubre la Tarea 6, paso 1.
4. **Intención de 120 caracteres:** la tarjeta no se desborda y el panel no deja escribir más. Lo cubren la Tarea 2 (`maxLength`) y la Tarea 6 (`line-clamp`), con una captura en la Tarea 8.
5. **Borrar la intención de un aroma existente:** se guarda como `null` y la tarjeta desaparece. Lo cubre la Tarea 1 (test de `update`).

---

### Tarea 1: Backend, campo `intention` en los aromas

**Archivos:**
- Modificar: `renacer-backend/src/main/java/com/renacer/renacer/app/fragrances/models/FragranceModel.java`
- Modificar: `renacer-backend/src/main/java/com/renacer/renacer/app/fragrances/models/FragranceModelInputDTO.java`
- Modificar: `renacer-backend/src/main/java/com/renacer/renacer/app/fragrances/services/FragranceService.java` (en `saveFragrance` y `updateFragrance`)
- Test: `renacer-backend/src/test/java/com/renacer/renacer/app/fragrances/services/FragranceServiceTest.java`

**Interfaces:**
- Produce: JSON de aroma con `"intention": string | null`.
- Produce: `static String FragranceService.normalizeIntention(String raw)`, que recorta los espacios y devuelve `null` si queda vacío.

- [ ] **Paso 1: crear la rama.** `git -C /home/graso/projects/renacer/renacer-backend checkout -b feat/fragrance-intention`

- [ ] **Paso 2: escribir los tests que fallan.** `@ExtendWith(MockitoExtension.class)` con `@Mock FragranceRepository`, `@Mock CloudinaryService` y `@InjectMocks FragranceService`. Configurar `save` para que devuelva su argumento.
  - `saveFragrance_guardaIntencionRecortada`: con el DTO `intention = "  Calma · para volver a vos  "`, el modelo guardado tiene `getIntention()` igual a `"Calma · para volver a vos"`.
  - `saveFragrance_intencionEnBlancoQuedaNull`: con el DTO `intention = "   "`, `getIntention()` es `null`.
  - `updateFragrance_borrarIntencion`: el aroma existente tiene `intention = "Calma"` y el DTO `intention = null`. Después de `updateFragrance(1, dto, null)`, `getIntention()` es `null`.
  - En `updateFragrance` con `image` nulo, Cloudinary no se llama: `verifyNoInteractions(cloudinary)` si el método actual no sube nada con imagen nula. Si sí lo hace, se omite esa verificación.

- [ ] **Paso 3: correrlos y ver que fallan.** `./mvnw -q test -Dtest=FragranceServiceTest`. Esperado: falla de compilación porque `setIntention` no existe.

- [ ] **Paso 4: implementar.**
  - `FragranceModel`: `@Size(max = 120) @Column(length = 120) String intention;`, opcional y sin `@NotBlank`.
  - DTO: `@Size(max = 120) String intention;`.
  - Servicio: `normalizeIntention` y su llamada en `saveFragrance` y en `updateFragrance`. En `update` siempre se asigna, para que enviar `null` la borre.

- [ ] **Paso 5: correr y ver que pasan.** `./mvnw -q test -Dtest=FragranceServiceTest`. Esperado: `Tests run: 4, Failures: 0`.

- [ ] **Paso 6: commit.**
  ```bash
  git add src/main/java/com/renacer/renacer/app/fragrances src/test/java/com/renacer/renacer/app/fragrances
  git commit -m "feat: campo opcional intention en aromas"
  ```

### Tarea 2: Frontend, tipo `Fragrance` y campo en el panel

**Archivos:**
- Modificar: `types/product.ts` (interfaz `Fragrance`)
- Modificar: `components/adminComponents/fragrancesComponents/FragranceForm.tsx`

**Interfaces:**
- Produce: `Fragrance.intention?: string | null`.
- Las acciones `createFragrance` y `updateFragrance` no cambian: el formulario ya serializa todo el objeto como `fragranceModel`.

- [ ] **Paso 1:** sumar `intention?: string | null` a `Fragrance` y a la interfaz local `Aroma` del formulario.

- [ ] **Paso 2:** sumar un campo entre "Descripción" y "Guardar".
  - `<Field label="Intención (opcional)" htmlFor="intention">`
  - `<Input id="intention" maxLength={120} placeholder="Calma · para volver a vos" {...register("intention")} />`
  - Texto de ayuda en `text-sm text-ink-soft/70`: **"Se muestra en la portada, en «¿Qué querés atraer hoy?», solo si el aroma tiene productos."**
  - El campo no es obligatorio y no afecta a `isValid`.

- [ ] **Paso 3: verificar.** `pnpm lint && npx tsc --noEmit`. Esperado: sin errores. Además, con `pnpm dev`, abrir `/admin/aroma/2` y confirmar que el campo aparece con el valor guardado (vacío si el backend todavía no tiene la columna).

- [ ] **Paso 4: commit.** `git add types/product.ts components/adminComponents/fragrancesComponents/FragranceForm.tsx && git commit -m "feat(admin): campo intención en aromas"`

### Tarea 3: Base visual: `.dawn-theme`, letra manuscrita y tarjetas claras

**Archivos:**
- Modificar: `app/globals.css`
- Modificar: `app/layout.tsx`
- Modificar: `components/productComponents/ProductGrid.tsx`
- Modificar: `components/productComponents/ProductGridItem.tsx`

**Interfaces:**
- Produce: la clase CSS `.dawn-theme`, que restaura sobre su contenido los valores claros originales de `@theme`: `cream-*`, `terracotta-*`, `brown-*`, `sage-*`, `ink: #2b211a`, `ink-soft` y las variables `--button-*` / `--badge-*` que redefine `home-theme`. Los valores salen del bloque `@theme` de `app/globals.css`.
- Produce: la utilidad `font-script`, con `--font-script` en `@theme` apuntando a `var(--font-great-vibes)`.
- Produce: `ProductGrid({ products, tone?: "dark" | "light" })` y `ProductGridItem({ product, tone?: "dark" | "light" })`. Por defecto es `"dark"` y se ve igual que hoy.

- [ ] **Paso 1:** en `app/layout.tsx`, cargar `Great_Vibes` (`weight: "400"`, `subsets: ["latin"]`, `variable: "--font-great-vibes"`, `display: "swap"`) y sumar su variable a la clase de `<html>`.

- [ ] **Paso 2:** en `globals.css`, agregar `.dawn-theme` después de `.home-theme` y `--font-script` en `@theme`.

- [ ] **Paso 3:** con `tone="light"`, `ProductGridItem` usa:
  - `article`: `bg-[#fffaf2] border-[#2b211a]/10 hover:border-[#2b211a]/20`
  - nombre: `text-[#2b211a] hover:text-[#9b6b2f]`
  - precio: `text-[#9b6b2f]`
  - precio tachado: `text-[#2b211a]/50`

  La rama `dark` queda idéntica. `ProductGrid` pasa `tone` a cada ítem.

- [ ] **Paso 4: verificar.** `pnpm lint && npx tsc --noEmit`. Además, una captura de `/productos` a 1440×900 (ver el comando en la Tarea 8) comparada con `/tmp/claude-1000/s/100756288008/scratchpad/shot/v2-productos-1440x900.png`: tiene que verse igual.

- [ ] **Paso 5: commit.** `git add app/globals.css app/layout.tsx components/productComponents/ProductGrid.tsx components/productComponents/ProductGridItem.tsx && git commit -m "feat: tema dawn, letra manuscrita y tarjetas claras"`

### Tarea 4: Hero, texto de fondo en español

**Archivos:**
- Modificar: `components/homeComponents/Carrousel.tsx` (las propiedades `marquee:` de las 4 escenas: líneas 226, 247, 268 y 282)

- [ ] **Paso 1:** reemplazar los textos.

  | Antes | Después |
  |---|---|
  | `"Golden Amber"` | `"Ámbar Dorado"` |
  | `"Crimson & Ruby"` | `"Carmesí y Rubí"` |
  | `"Wild Fig & Cedar"` | `"Higo y Cedro"` |
  | `"Indigo Bloom"` | `"Flor Índigo"` |

  No cambian los colores `theme.marquee`.

- [ ] **Paso 2: verificar.** `pnpm lint`, más una captura de `/` a 1440×900 y a 390×844: el texto de fondo está en español y el resto del hero no cambió.

- [ ] **Paso 3: commit.** `git add components/homeComponents/Carrousel.tsx && git commit -m "feat(hero): texto de fondo en español"`

### Tarea 5: Secciones fijas: promesa, personalizá, testimonios y newsletter

**Archivos:**
- Crear: `components/homeComponents/BrandPromise.tsx`, para la sección 2.
- Crear: `components/homeComponents/CustomCandleInvite.tsx`, para la sección 5.
- Reescribir: `components/homeComponents/Testimonials.tsx`, para la sección 6.
- Modificar: `components/homeComponents/Newsletter.tsx`, para la sección 7, en colores cálidos.

**Interfaces:**
- Produce: `BrandPromise()`, `CustomCandleInvite()`, `Testimonials()` y `Newsletter()`, todos sin props.
  - `Testimonials` devuelve `null` si su lista está vacía.
- La lista de testimonios es la constante `testimonios: { texto: string; firma: string }[]`, dentro de `Testimonials.tsx`.
- Las secciones 2, 6 y 7 se pensaron para ir dentro de `.dawn-theme` (Tarea 8). La 5 es un bloque oscuro propio, con colores literales.

- [ ] **Paso 1: `BrandPromise`.**
  - Fondo: `bg-[linear-gradient(...)]`, que va del color de abajo del hero (`#0d120e`, o el que corresponda al degradé del `Carrousel`) a `#f6efe4`. Es lo bastante alto para que se sienta como un amanecer: tiene que verse en la captura y no ser un corte.
  - Contenido:
    - Título en `font-script`, en `#4a3324` sobre la parte clara: **"Hechas con luz e intención"**.
    - Tres ítems, cada uno con un ícono de línea fina `react-icons/io5` y título en `font-serif`:
      - **Cera de soja.** "Combustión limpia y lenta, para que tu vela te acompañe más tiempo."
      - **Hechas a mano.** "En Córdoba, una por una, con tiempo y cariño."
      - **Envíos a todo el país.** "Desde Córdoba hasta tu casa, estés donde estés."
  - Columnas: 1 en móvil y 3 desde `sm`.

- [ ] **Paso 2: `CustomCandleInvite`.**
  - Bloque `bg-[#1a1512]` con detalles `#c9a24a` / `#e6c77e`, en dos columnas desde `md` (una en móvil).
  - Columna izquierda:
    - eyebrow **"Personalizá"**
    - título serif **"Regalá luz con tus palabras"**
    - texto **"Elegí el envase, el tamaño, el aroma y el color, y sumá una frase o un nombre a la etiqueta. Una vela única, para vos o para alguien especial."**
  - Botón **"Armá tu vela"**:
    - es un enlace `<a target="_blank" rel="noopener noreferrer">` a `https://wa.me/5493512237436?text=` con `encodeURIComponent("¡Hola Renacer! ✨ Quiero armar una vela personalizada.")`;
    - estilo: fondo `#e9b44c`, texto `#1a1512`, `rounded-full`, `min-h-12`.
  - Columna derecha: una etiqueta de muestra en CSS, sin imagen.
    - Rectángulo `#111` con borde dorado.
    - `font-script` **"Para Sofi"**.
    - Debajo, en chico: **"que nunca te falte la luz"**.

- [ ] **Paso 3: `Testimonials`.**
  - Eyebrow **"Ustedes"**, título **"Lo que nos cuentan"**.
  - Una tarjeta `#fffaf2` por mensaje, `<figure>` / `<blockquote>` / `<figcaption>`, sin estrellas.
  - Columnas: 1 en móvil y 3 desde `md`.
  - Contenido exacto:
    ```ts
    const testimonios = [
        { texto: "¡Amé mi vela! Fragancia espectacular que da calidez a mi lugar de relajación.", firma: "Desde Córdoba" },
        { texto: "Las fragancias de estas velitas son un mimo 🌠", firma: "Desde Córdoba" },
        { texto: "Lloré, no sé por qué lloré, pero gracias.", firma: "Desde Instagram" },
    ];
    ```

- [ ] **Paso 4: `Newsletter`.** Se mantiene la lógica. Solo cambian los colores:
  - fondo `#efe2cf`
  - título `#2b211a`
  - texto `#2b211a`/70
  - ícono con borde `#9b6b2f`/30
  - input con fondo blanco y borde `#2b211a`/20
  - mensaje de éxito sobre `#fffaf2`

  Se reemplazan todos los `text-white`, `bg-white/*` y `bg-brown-800`.

- [ ] **Paso 5: verificar.** `pnpm lint && npx tsc --noEmit`. Esperado: sin errores.

- [ ] **Paso 6: commit.** `git add components/homeComponents/{BrandPromise,CustomCandleInvite,Testimonials,Newsletter}.tsx && git commit -m "feat(home): secciones promesa, personalizá, testimonios reales y newsletter cálido"`

### Tarea 6: Sección de intenciones (con datos)

**Archivos:**
- Crear: `actions/fragrances/getHomeIntentions.ts`
- Crear: `components/homeComponents/Intentions.tsx`

**Interfaces:**
- Consume: `getFragrances()` → `{ ok, fragrances? }` y `getProducts({ fragranceId, size: 1, page: 0 })` → `{ ok, products?: { content: Product[] } }`. Las dos ya existen.
- Produce: `getHomeIntentions(): Promise<Fragrance[]>` (server action) y `Intentions()`, un server component async sin props que devuelve `null` si no hay intenciones.

- [ ] **Paso 1: `getHomeIntentions`.**
  1. Si `getFragrances()` no devuelve `ok`, o la respuesta no es un array, devuelve `[]`.
  2. Se queda con los aromas cuya `intention?.trim()` no esté vacía. Si el backend es viejo y no manda el campo, quedan cero.
  3. Para cada uno, en paralelo con `Promise.all`, llama a `getProducts({ fragranceId: f.id, size: 1, page: 0 })` y lo conserva solo si `ok` y `products.content.length > 0`. Un 404 da `ok: false` y se descarta.
  4. Devuelve como máximo **6**, en el orden del backend.

- [ ] **Paso 2: `Intentions`.**
  - Eyebrow **"Intenciones"**, título serif **"¿Qué querés atraer hoy?"** y bajada **"Cada aroma tiene un propósito. Elegí el tuyo y encendé tu intención."**
  - Grilla: 2 columnas en móvil y 3 desde `md`. Cada tarjeta es un `Link` a `/productos?fragranceId={id}`, con:
    - la imagen del aroma (`next/image`, `fill`, `object-cover`, `aspect-[4/5]`) con un degradé negro abajo;
    - encima, la **intención** en `font-serif` `#e6c77e` con `line-clamp-2`;
    - el **nombre del aroma** en chico, en blanco/80;
    - foco visible `outline-amber-400`.

- [ ] **Paso 3: verificar.** `pnpm lint && npx tsc --noEmit`. Esperado: sin errores.

- [ ] **Paso 4: commit.** `git add actions/fragrances/getHomeIntentions.ts components/homeComponents/Intentions.tsx && git commit -m "feat(home): sección elegí tu intención"`

### Tarea 7: "Los más elegidos"

**Archivos:**
- Modificar: `components/homeComponents/FeaturedProducts.tsx`

**Interfaces:**
- Consume: `ProductGrid` con `tone="light"` (Tarea 3).

- [ ] **Paso 1:** el eyebrow pasa a **"Favoritos"**, el título a **"Los más elegidos"** y la descripción a **"Las velas que más eligen para regalar y regalarse."**
  - El `SectionHeading` actual tiene colores oscuros fijos (`text-white`, `text-amber-300`). Hay dos opciones: sumarle `tone?: "dark" | "light"` con la misma convención que `ProductGrid` (light: título `#2b211a`, eyebrow `#9b6b2f`, línea `#9b6b2f`), o usar un encabezado local.
  - Grilla con `tone="light"`.
  - Debajo, un enlace a `/productos` con el texto **"Ver toda la tienda"**, como botón contorneado en `#2b211a`.

- [ ] **Paso 2: verificar.** `pnpm lint && npx tsc --noEmit`.

- [ ] **Paso 3: commit.** `git add components/homeComponents/FeaturedProducts.tsx components/homeComponents/SectionHeading.tsx && git commit -m "feat(home): los más elegidos en tono claro"`

### Tarea 8: Armar la portada y limpiar

**Archivos:**
- Reescribir: `app/page.tsx`
- Borrar: `components/homeComponents/Cartel.tsx`, `NewArrivals.tsx` y `PromoBanner.tsx`, y `app/style.module.css` si `grep -rn "style.module" app components` no encuentra otros usos.

**Interfaces:**
- Consume: todos los componentes de las Tareas 4 a 7.

- [ ] **Paso 1:** `app/page.tsx` conserva `metadata` y `revalidate = 3600`. Orden:
  ```tsx
  <main className="w-full text-ink">
    <div className="relative w-full overflow-hidden"><Carrousel /></div>
    <BrandPromise />
    <div className="dawn-theme bg-[#f6efe4] text-[#2b211a]">
      <Intentions />
      <FeaturedProducts />
    </div>
    <CustomCandleInvite />
    <div className="dawn-theme bg-[#f6efe4] text-[#2b211a]">
      <Testimonials />
      <Newsletter />
    </div>
  </main>
  ```
  Si `BrandPromise` necesita los tokens claros en su parte inferior, puede llevar `.dawn-theme` adentro.

- [ ] **Paso 2: borrar los componentes viejos** y confirmar que nada más los importa: `grep -rn "Cartel\|NewArrivals\|PromoBanner\|style.module" app components` sin resultados.

- [ ] **Paso 3: verificar el build.** `pnpm lint && pnpm build`. Esperado: compila sin errores. Si `pnpm dev` está corriendo, detenerlo antes del build y volver a levantarlo después.

- [ ] **Paso 4: capturas.** Con `pnpm dev` levantado:
  ```bash
  C=~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome; D=/tmp/claude-1000/s/100756288008/scratchpad/shot
  for w in 390x844 768x1024 1024x1366 1024x768 1440x900; do
    $C --headless=new --no-sandbox --hide-scrollbars --virtual-time-budget=8000 --window-size=${w%x*},6000 --screenshot=$D/v3-home-$w.png http://localhost:3000/
  done
  ```
  Revisar en cada una:
  - el hero se ve igual que antes, salvo el texto de fondo;
  - el paso de oscuro a crema es suave, sin línea de corte;
  - el texto es legible sobre crema (ningún texto blanco perdido);
  - las tarjetas de producto son claras;
  - la etiqueta de muestra y el botón de WhatsApp se ven bien;
  - los 3 testimonios están alineados;
  - no hay desbordes horizontales.

  Para el punto 4 de "Puntos para revisar", cargar temporalmente una intención de 120 caracteres en un aroma con productos, capturar y volver a dejarla como estaba. Si el backend con `intention` todavía no está desplegado, anotarlo y verificar solo que la sección no aparece (punto 1).

- [ ] **Paso 5: commit.** `git add app/page.tsx && git rm components/homeComponents/{Cartel,NewArrivals,PromoBanner}.tsx app/style.module.css && git commit -m "feat(home): portada de la noche a la luz"`
