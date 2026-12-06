export interface Fragrance {
    id: number;
    name: string;
    description: string;
    image: string;
    intention?: string | null;
}

export type ProductBadge = "NUEVO" | "OFERTA" | null;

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
    badge?: ProductBadge;
    salePrice?: number | null;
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
    fragranceId?: number | number[];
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
