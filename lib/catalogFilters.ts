import { CATEGORIES } from "@/data/categories";
import type { Availability, ProductFilters, Promo } from "@/types/product";

/**
 * Estado del catálogo tal como vive en la URL. Es la única fuente de verdad: los
 * filtros, el orden y cuántas tandas de "Cargar más" hay cargadas se leen y se
 * escriben acá, así "Atrás" y los links compartidos reconstruyen la misma vista.
 *
 *   /productos?category=ENVASE,MOLDE&fragranceId=1,3&promo=OFERTA&availability=IN_STOCK
 *             &minPrice=1000&maxPrice=5000&sort=price_asc&page=2
 *
 * /productos/<slug> es la entrada por categoría: mientras esa siga siendo la única categoría
 * marcada, la URL se queda ahí; si cambia, se pasa a /productos?category=... Desde /productos
 * nunca se salta a /productos/<slug>, para no cambiar de ruta (y cerrar el drawer) al filtrar.
 * `page` cuenta tandas extra: page=2 significa que se ven las tandas 0, 1 y 2.
 */
export interface CatalogFilters {
    categories: string[];
    fragranceIds: number[];
    promos: Promo[];
    availability: Availability[];
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
    page: number;
}

export const PAGE_SIZE = 12;
/** Tope de tandas que se reconstruyen desde la URL, para que ?page=999 no pida miles de productos. */
export const MAX_PAGE = 19;

export const PROMO_OPTIONS: { value: Promo; label: string }[] = [
    { value: "NUEVO", label: "Nuevos" },
    { value: "OFERTA", label: "En oferta" },
];

export const AVAILABILITY_OPTIONS: { value: Availability; label: string }[] = [
    { value: "IN_STOCK", label: "En stock" },
    { value: "OUT_OF_STOCK", label: "Sin stock" },
];

export const SORT_OPTIONS = [
    { value: "", label: "Relevancia" },
    { value: "newest", label: "Más nuevos" },
    { value: "price_asc", label: "Precio: menor a mayor" },
    { value: "price_desc", label: "Precio: mayor a menor" },
];

type RawParams = Record<string, string | string[] | undefined>;

/** Acepta tanto ?x=a,b como ?x=a&x=b. */
const list = (raw: string | string[] | undefined) =>
    (Array.isArray(raw) ? raw : raw ? [raw] : [])
        .flatMap((v) => v.split(","))
        .map((v) => v.trim())
        .filter(Boolean);

const oneOf = <T extends string>(allowed: readonly T[]) => (values: string[]) =>
    [...new Set(values.map((v) => v.toUpperCase()))].filter((v): v is T => (allowed as readonly string[]).includes(v));

const positiveNumber = (raw: string | string[] | undefined) => {
    const n = Number(Array.isArray(raw) ? raw[0] : raw);
    return raw !== undefined && raw !== "" && Number.isFinite(n) && n >= 0 ? n : undefined;
};

const categoryValues = CATEGORIES.map((c) => c.value);
const sortValues = SORT_OPTIONS.map((o) => o.value).filter(Boolean);

export function parseCatalogFilters(sp: RawParams, fixedCategory?: string): CatalogFilters {
    const page = Math.trunc(positiveNumber(sp.page) ?? 0);
    const sort = Array.isArray(sp.sort) ? sp.sort[0] : sp.sort;
    return {
        categories: fixedCategory ? [fixedCategory] : oneOf(categoryValues)(list(sp.category)),
        fragranceIds: [...new Set(list(sp.fragranceId).map(Number).filter((n) => Number.isInteger(n) && n > 0))],
        promos: oneOf(PROMO_OPTIONS.map((o) => o.value))(list(sp.promo)),
        availability: oneOf(AVAILABILITY_OPTIONS.map((o) => o.value))(list(sp.availability)),
        minPrice: positiveNumber(sp.minPrice),
        maxPrice: positiveNumber(sp.maxPrice),
        sort: sort && sortValues.includes(sort) ? sort : undefined,
        page: Math.min(page, MAX_PAGE),
    };
}

/** Cambia filtros: siempre vuelve a la primera tanda. */
export function withFilters(current: CatalogFilters, patch: Partial<CatalogFilters>): CatalogFilters {
    return { ...current, ...patch, page: 0 };
}

export function toggle<T>(values: T[], value: T): T[] {
    return values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
}

/** URL del catálogo para un estado dado. `routeCategory`: la categoría de /productos/<slug>, si se está ahí. */
export function catalogHref(f: CatalogFilters, routeCategory?: string): string {
    const params = new URLSearchParams();
    const single =
        routeCategory && f.categories.length === 1 && f.categories[0] === routeCategory
            ? CATEGORIES.find((c) => c.value === routeCategory)
            : undefined;
    if (!single && f.categories.length) params.set("category", f.categories.join(","));
    if (f.fragranceIds.length) params.set("fragranceId", f.fragranceIds.join(","));
    if (f.promos.length) params.set("promo", f.promos.join(","));
    if (f.availability.length) params.set("availability", f.availability.join(","));
    if (f.minPrice !== undefined) params.set("minPrice", String(f.minPrice));
    if (f.maxPrice !== undefined) params.set("maxPrice", String(f.maxPrice));
    if (f.sort) params.set("sort", f.sort);
    if (f.page > 0) params.set("page", String(f.page));
    const path = single ? `/productos/${single.slug}` : "/productos";
    const qs = params.toString();
    return qs ? `${path}?${qs}` : path;
}

/** Identifica el resultado de unos filtros, sin importar cuántas tandas haya cargadas. */
export function filtersKey(f: CatalogFilters): string {
    return catalogHref({ ...f, page: 0 }, f.categories[0]);
}

/** Cantidad de filtros marcados (para el botón "Filtros (n)" en mobile). El orden no cuenta. */
export function countActiveFilters(f: CatalogFilters): number {
    return (
        f.categories.length +
        f.fragranceIds.length +
        f.promos.length +
        f.availability.length +
        (f.minPrice !== undefined || f.maxPrice !== undefined ? 1 : 0)
    );
}

/** Traduce el estado de la URL a la consulta del backend. */
export function toProductQuery(f: CatalogFilters, page: number, size: number): ProductFilters {
    return {
        category: f.categories,
        fragranceId: f.fragranceIds,
        promo: f.promos,
        availability: f.availability,
        minPrice: f.minPrice,
        maxPrice: f.maxPrice,
        sort: f.sort,
        page,
        size,
    };
}
