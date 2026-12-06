import type { Product } from "@/types/product";

/**
 * Helpers de presentación para "nuevo" y "en oferta".
 * Las reglas (si está en oferta, el precio final) las decide el backend; acá solo se formatea.
 */

export const AR_TZ = "America/Argentina/Buenos_Aires";
/** Argentina no tiene horario de verano: UTC-3 todo el año. */
const AR_OFFSET_MS = -3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const NEW_DURATION_MS = 30 * DAY_MS;
const ENDS_SOON_MS = 3 * DAY_MS;

/**
 * Precio a mostrar. Si el backend todavía no envía finalPrice (despliegue a medias), cae al precio de lista.
 * Solo para mostrar: para cobrar, placeOrder exige finalPrice.
 */
export function displayPrice(p: Pick<Product, "price" | "finalPrice">): number {
    return typeof p.finalPrice === "number" ? p.finalPrice : p.price;
}

/** Porcentaje de descuento redondeado; 0 si no hay descuento. */
export function discountPercent(p: Pick<Product, "price" | "finalPrice">): number {
    const final = displayPrice(p);
    if (!p.price || final >= p.price) return 0;
    return Math.round((1 - final / p.price) * 100);
}

/** "dd/mm" en hora de Argentina. */
export function formatShortDate(iso: string): string {
    return new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "2-digit", timeZone: AR_TZ }).format(new Date(iso));
}

/** Faltan 3 días o menos y todavía no venció. */
export function endsSoon(iso: string | null | undefined, now: Date = new Date()): boolean {
    if (!iso) return false;
    const left = new Date(iso).getTime() - now.getTime();
    return left > 0 && left <= ENDS_SOON_MS;
}

/** ISO (UTC) → valor para <input type="datetime-local"> en hora de Argentina ("YYYY-MM-DDTHH:mm"). */
export function isoToArLocalInput(iso: string | null | undefined): string {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Date(date.getTime() + AR_OFFSET_MS).toISOString().slice(0, 16);
}

/** Valor de <input type="datetime-local"> interpretado en hora de Argentina → ISO (UTC). "" → null. */
export function arLocalInputToIso(local: string): string | null {
    if (!local) return null;
    const asUtc = new Date(`${local}:00Z`);
    if (Number.isNaN(asUtc.getTime())) return null;
    return new Date(asUtc.getTime() - AR_OFFSET_MS).toISOString();
}

/** Fecha por defecto hasta la que un producto se muestra como nuevo: alta + 30 días (o ahora + 30 días). */
export function defaultNewUntil(createdAt?: string): string {
    const base = createdAt ? new Date(createdAt).getTime() : Date.now();
    return new Date(base + NEW_DURATION_MS).toISOString();
}
