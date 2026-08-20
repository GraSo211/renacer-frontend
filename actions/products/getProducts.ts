"use server";

import type { ProductFilters } from "@/types/product";

export const getProducts = async (filters: ProductFilters = {}) => {
    try {
        const params = new URLSearchParams();

        if (filters.category) params.set("category", filters.category);
        if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
        if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
        if (filters.fragranceId !== undefined) params.set("fragranceId", String(filters.fragranceId));
        if (filters.sort) params.set("sort", filters.sort);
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
