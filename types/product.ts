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
    created_at?: string;
    updated_at?: string;
}

export interface ProductFilters {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    fragranceId?: number;
    sort?: string;
    page?: number;
    size?: number;
    q?: string;
}
