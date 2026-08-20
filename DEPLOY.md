# Deploy y entorno local — Renacer

Este proyecto es full-stack: **backend** (Spring Boot, `renacer-backend/`) y **frontend** (Next.js, `renacer-frontend/`). El backend se despliega en **Koyeb** y el frontend en **Vercel**. Ambos deben funcionar en local.

## Variables de entorno

### Backend (`renacer-backend/.env`)
- `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` — PostgreSQL.
- `CLOUDINARY_KEY`, `CLOUDINARY_SECRET`, `CLOUDINARY_NAME` — host de imágenes.
- `SECURITY_KEY` — secreto JWT.
- `MERCADOPAGO_ACCESS_TOKEN` — pagos.
- `SERVER_PORT` — puerto del contenedor (mapea a 8080 interno).

### Frontend (`renacer-frontend/.env`)
- `BACKEND_URL` — **apunta al backend**. En producción es la URL de Koyeb; en local apunta al backend local.
- `NEXTAUTH_SECRET`
- `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY`
- `MAILCHIMP_API_KEY` — API key de Mailchimp (solo servidor, nunca `NEXT_PUBLIC_*`). Formato `clave-datacenter` (p. ej. `abc123-us13`).
- `MAILCHIMP_LIST_ID` — ID de la audiencia de Mailchimp.

## Correr en local

### Backend (opción A — docker-compose, incluye PostgreSQL)
```bash
cd renacer-backend
docker compose up --build
```
El backend queda en `http://localhost:3000` (mapeo `${SERVER_PORT}:8080`).

### Backend (opción B — Maven + PostgreSQL propio)
```bash
cd renacer-backend
JAVA_HOME=/usr/lib/jvm/java-21-openjdk ./mvnw spring-boot:run
```
> **Importante**: usar **JDK 21**. El JDK por defecto (26) rompe el procesamiento de Lombok. Compilar: `JAVA_HOME=/usr/lib/jvm/java-21-openjdk ./mvnw -q compile`.

### Frontend
```bash
cd renacer-frontend
# apuntar BACKEND_URL al backend local
# en .env: BACKEND_URL=http://localhost:3000
pnpm install
pnpm dev   # puerto 3000
```

## Desplegar

### Backend → Koyeb
1. Commit y push de `renacer-backend/`.
2. En Koyeb, redeployar el servicio (build del Dockerfile / repo). El `docker-compose.yml` y `Dockerfile` ya están configurados.
3. Configurar las variables de entorno en Koyeb (las mismas del `.env`).
4. **Nota**: el frontend en Vercel usa `BACKEND_URL` de producción (Koyeb). Los cambios de backend solo se ven en prod tras este redeploy.

### Frontend → Vercel
1. Commit y push de `renacer-frontend/`.
2. En Vercel, configurar `BACKEND_URL` = URL de Koyeb, `NEXTAUTH_SECRET`, `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY`.
3. Deploy.

## Flujo local ↔ producción
- **Local**: `BACKEND_URL=http://localhost:3000` (backend local).
- **Producción**: `BACKEND_URL=https://<koyeb>.app` (backend en Koyeb).
- Al cambiar de entorno, actualizar `BACKEND_URL` en `renacer-frontend/.env` (local) o en las variables de Vercel (prod).

## Verificación
- Backend: `JAVA_HOME=/usr/lib/jvm/java-21-openjdk ./mvnw -q compile` (compila). El test `contextLoads` requiere DB viva.
- Frontend: `pnpm build` y `pnpm lint` (no hay suite de tests).
