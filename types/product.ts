export interface Fragrance {
    id: number;
    name: string;
    description: string;
    image: string;
    intention?: string | null;
}

/** Estado de la oferta, calculado por el backend en cada lectura. */
export type SaleStatus = "NONE" | "SCHEDULED" | "ACTIVE" | "EXPIRED";

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    category: string;
    price: number;
    images: string[];
    stock?: number | null;
    featured?: boolean;
    salePrice?: number | null;
    /** Fechas ISO (UTC). Sin inicio: rige ya. Sin fin: no vence. */
    saleStartsAt?: string | null;
    saleEndsAt?: string | null;
    /** Hasta cuándo se muestra como nuevo. Sin valor: alta + 30 días. */
    newUntil?: string | null;
    /** Calculados por el backend: usar siempre estos, no recalcular la oferta en el front. */
    isNew: boolean;
    onSale: boolean;
    finalPrice: number;
    saleStatus: SaleStatus;
    fragrances?: Fragrance[];
    /** Promedio de reviews (1–5). Todavía no existe en el backend: la tarjeta lo muestra solo si llega. */
    rating?: number | null;
    reviewCount?: number | null;
    created_at?: string;
    updated_at?: string;
}

export type Promo = "NUEVO" | "OFERTA";
export type Availability = "IN_STOCK" | "OUT_OF_STOCK";

export interface ProductFilters {
    category?: string | string[];
    minPrice?: number;
    maxPrice?: number;
    promo?: Promo[];
    availability?: Availability[];
    sort?: string;
    page?: number;
    size?: number;
    q?: string;
}

/** Respuesta paginada de Spring (Page<ProductModel>). */
export interface ProductPage {
    content: Product[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}
