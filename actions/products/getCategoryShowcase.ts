"use server";

import { CATEGORIES, type Category } from "@/data/categories";
import type { Product } from "@/types/product";
import { getProducts } from "./getProducts";

export interface CategoryShowcase extends Category {
    count: number;
    image: string | null;
}

/**
 * Cada categoría con su cantidad de productos y una foto de portada (la del
 * producto más reciente). Las categorías vacías se omiten para no llevar a
 * una tienda sin productos.
 */
export const getCategoryShowcase = async (): Promise<CategoryShowcase[]> => {
    const results = await Promise.all(
        CATEGORIES.map(async (category) => {
            const res = await getProducts({ category: category.value, sort: "newest", size: 1, page: 0 });
            const content: Product[] = res.ok && Array.isArray(res.products?.content) ? res.products.content : [];
            const count: number = res.ok ? Number(res.products?.totalElements ?? content.length) : 0;
            return { ...category, count, image: content[0]?.images?.[0] ?? null };
        })
    );
    return results.filter((c) => c.count > 0);
};
