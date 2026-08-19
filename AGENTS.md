# AGENTS.md

Next.js 15 (App Router, Turbopack) + React 19 storefront for "Renacer" (candles & aromas). UI copy is Spanish.

## Commands

- `pnpm dev` — dev server on the default port (3000) with Turbopack.
- `pnpm build` — production build (this is the main verification; there is **no test suite**).
- `pnpm lint` — `next lint` (ESLint 9 flat config, `next/core-web-vitals` + `next/typescript`).

There is no test framework or test script. Verify changes with `pnpm build` (and `pnpm lint`).

## Package manager

Use **pnpm** for installs and scripts (`pnpm install`, `pnpm dev`, `pnpm build`). `pnpm-lock.yaml` + `pnpm-workspace.yaml` are the active lockfiles. `package-lock.json` (npm) is still committed from the old setup — keep it in sync if you add dependencies, but pnpm is the preferred tool.

## Environment

`.env` is gitignored but required to run. It must contain:
- `BACKEND_URL` — external backend API (currently a Koyeb-hosted instance).
- `NEXTAUTH_SECRET`
- `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY`

If the app fails to fetch data or auth breaks, check `.env` first.

## Architecture

- **Backend is external.** There is no local API. All data access goes through server actions in `actions/` (e.g. `actions/products/*`, `actions/order/*`) that `fetch` `${process.env.BACKEND_URL}/api/...`. Server actions are the boundary — don't call the backend directly from components.
- **Auth**: NextAuth v5 beta, JWT session strategy, credentials provider. Config lives in `auth.config.ts` (not `auth.ts`); session/user types are augmented in `nextauth.d.ts`. `middleware.ts` protects `/admin` routes. The JWT returned by the backend is stored on the session user and used as the bearer token for authenticated backend calls.
- **Client state**: Zustand stores with `persist` in `services/stores/` (`cart`, `address`, `sideMenu`). Cart items are keyed by `id + color + fragrance`.
- **Path alias**: `@/*` → repo root (`./*`), e.g. `@/auth.config`, `@/components/...`.
- **Styling**: Tailwind CSS **v4** (CSS-first — `@import "tailwindcss"` in `app/globals.css`; no `tailwind.config`). Font: Montserrat via `next/font/google` in `app/layout.tsx`.
- **Images**: `next/image` remote patterns allow only `res.cloudinary.com` (see `next.config.ts`). Cloudinary is the image host.
- **Server actions** have `bodySizeLimit: "5mb"` enabled (for image uploads) — keep uploads under that.

## Conventions

- UI text is Spanish; keep new copy in Spanish.
- Route structure: `app/productos/[category]`, `app/producto/[slug]`, `app/admin/*`, `app/pedidos/*`, `app/checkout/*`.
- Admin pages live under `app/admin/` and are gated by the auth middleware.
