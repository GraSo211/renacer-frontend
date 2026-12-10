# Renacer — Frontend

Tienda online de **Renacer** (velas y aromas): catálogo, carrito, checkout con Mercado Pago (con cupones de descuento), pedidos con estado de envío, reseñas, favoritos y un panel de administración completo. Consume la [API en Spring Boot](https://github.com/GraSo211/renacer-backend).

## Stack

- Next.js 15 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS v4 (configuración en `app/globals.css`, sin `tailwind.config`)
- NextAuth v5 (credenciales, sesión JWT)
- Zustand para el estado del cliente (carrito, dirección, menú)
- Mercado Pago (`@mercadopago/sdk-react`), Cloudinary para imágenes, Mailchimp para el newsletter
- Vercel Analytics

## Estructura

```
app/          # rutas (App Router)
├── productos/[category]   # catálogo por categoría
├── producto/[slug]        # detalle de producto
├── aromas, buscar, favoritos, preguntas-frecuentes
├── cart, checkout/        # carrito y compra (con campo de cupón)
├── pedidos/               # historial y detalle de pedidos
├── perfil, auth/          # cuenta, login, registro, recuperación
└── admin/                 # panel: resumen, productos, aromas, pedidos (filtros, estado de envío,
                           #   comprobantes, export CSV), usuarios, reseñas, cupones, preguntas
actions/      # server actions: única puerta de acceso al backend
components/   # componentes de UI agrupados por sección
services/     # stores de Zustand y utilidades
lib/          # filtros de catálogo, SEO, promociones, FAQ
types/, data/ # tipos y datos estáticos (categorías, provincias)
```

Los componentes nunca llaman al backend directamente: todo pasa por las server actions de `actions/`, que hacen `fetch` a `${BACKEND_URL}/api/...` usando el JWT de la sesión.

`middleware.ts` + `auth.config.ts` protegen las rutas de `/admin`.

## SEO y vista previa al compartir

- Metadata global (título, descripción, keywords, Open Graph, Twitter, robots, íconos) en `app/layout.tsx`; los datos compartidos (nombre, descripción, URL del sitio, JSON-LD) en `lib/seo.ts`. Cada página define su `title`, `description` y `canonical`.
- La imagen que se ve al copiar el link (WhatsApp, Facebook, X, etc.) es `app/opengraph-image.jpg` (y su copia `app/twitter-image.jpg`), de 1200×630. Next la publica y la agrega a los meta tags solo. Las páginas que definen su propio `openGraph`/`twitter` reutilizan `SHARE_IMAGES` de `lib/seo.ts`; las de producto usan sus propias fotos.
- `app/sitemap.ts`, `app/robots.ts` y `app/manifest.ts` generan sitemap, robots y manifest.
- Las redes cachean la vista previa: tras cambiar la imagen, refrescarla con el depurador de Facebook (Sharing Debugger).

## Variables de entorno

Crear un `.env` (no se versiona):

| Variable | Descripción |
|---|---|
| `BACKEND_URL` | URL del backend (local o Koyeb) |
| `NEXTAUTH_SECRET` | Secreto de NextAuth |
| `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY` | Public key de Mercado Pago |
| `MAILCHIMP_API_KEY` | API key de Mailchimp, formato `clave-datacenter` (solo servidor) |
| `MAILCHIMP_LIST_ID` | ID de la audiencia de Mailchimp |
| `NEXT_PUBLIC_SITE_URL` | (Opcional) URL canónica del sitio para SEO, sitemap y robots |
| `GOOGLE_SITE_VERIFICATION` | (Opcional) token de verificación de Google Search Console |

## Correr en local

```bash
pnpm install
pnpm dev
```

El backend también usa el puerto 3000 por defecto. Si corrés los dos en la misma máquina, levantá el frontend en otro puerto (`pnpm dev -p 3001`) y apuntá `BACKEND_URL=http://localhost:3000`.

## Scripts

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo con Turbopack |
| `pnpm build` | Build de producción (es la verificación principal: no hay suite de tests) |
| `pnpm start` | Sirve el build |
| `pnpm lint` | ESLint (`next/core-web-vitals` + `next/typescript`) |

## Deploy

Se despliega en **Vercel**. Configurar ahí `BACKEND_URL` con la URL del backend en Koyeb y el resto de las variables de entorno. Más detalle del flujo local ↔ producción en [`DEPLOY.md`](DEPLOY.md).
