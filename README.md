# Renacer — Frontend

Tienda online de **Renacer** (velas y aromas): catálogo, carrito, checkout con Mercado Pago, pedidos, reseñas, favoritos y un panel de administración. Consume la [API en Spring Boot](https://github.com/GraSo211/renacer-backend).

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
├── cart, checkout/        # carrito y compra
├── pedidos/               # historial y detalle de pedidos
├── perfil, auth/          # cuenta, login, registro, recuperación
└── admin/                 # panel: productos, aromas, pedidos, usuarios, preguntas
actions/      # server actions: única puerta de acceso al backend
components/   # componentes de UI agrupados por sección
services/     # stores de Zustand y utilidades
lib/          # filtros de catálogo, SEO, promociones, FAQ
types/, data/ # tipos y datos estáticos (categorías, provincias)
```

Los componentes nunca llaman al backend directamente: todo pasa por las server actions de `actions/`, que hacen `fetch` a `${BACKEND_URL}/api/...` usando el JWT de la sesión.

`middleware.ts` + `auth.config.ts` protegen las rutas de `/admin`.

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
