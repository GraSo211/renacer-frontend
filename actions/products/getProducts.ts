"use server";

import type { ProductFilters } from "@/types/product";

// El backend espera el formato JPA (campo,dirección), no las claves de la UI.
const backendSort: Record<string, string> = {
    newest: "created_at,desc",
    price_asc: "price,asc",
    price_desc: "price,desc",
};

export const getProducts = async (filters: ProductFilters = {}) => {
    try {
        const params = new URLSearchParams();

        const many = <T,>(value: T | T[] | undefined) => (value === undefined ? [] : Array.isArray(value) ? value : [value]);

        many(filters.category).forEach((c) => params.append("category", c));
        if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
        if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
        many(filters.fragranceId).forEach((id) => params.append("fragranceId", String(id)));
        many(filters.promo).forEach((p) => params.append("promo", p));
        many(filters.availability).forEach((a) => params.append("availability", a));
        if (filters.sort) params.set("sort", backendSort[filters.sort] ?? filters.sort);
        if (filters.page !== undefined) params.set("page", String(filters.page));
        if (filters.size !== undefined) params.set("size", String(filters.size));

        const queryString = params.toString();
        const response = await fetch(
            `${process.env.BACKEND_URL}/api/products/paginated${queryString ? `?${queryString}` : ""}`
        );

        if (response.status === 404) {
            return {
                ok: false,
            };
        }

        const products = await response.json();

        return {
            ok: true,
            products,
        };
    } catch (error) {
        console.error(error);
        return {
            ok: false,
        };
    }
};
