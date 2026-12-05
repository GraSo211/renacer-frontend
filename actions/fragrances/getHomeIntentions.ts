"use server";

import type { Fragrance, Product } from "@/types/product";
import { getFragrances } from "./getFragrances";
import { getProducts } from "@/actions/products/getProducts";

const MAX_INTENTIONS = 6;

/**
 * Aromas para "¿Qué querés atraer hoy?": solo los que tienen una intención
 * cargada y al menos un producto, para no llevar nunca a una tienda vacía.
 */
export const getHomeIntentions = async (): Promise<Fragrance[]> => {
    const res = await getFragrances();
    if (!res.ok || !Array.isArray(res.fragrances)) return [];

    const withIntention = (res.fragrances as Fragrance[]).filter((f) => !!f.intention?.trim());

    const checked = await Promise.all(
        withIntention.map(async (fragrance) => {
            const products = await getProducts({ fragranceId: fragrance.id, size: 1, page: 0 });
            const content: Product[] | undefined = products.ok ? products.products?.content : undefined;
            return Array.isArray(content) && content.length > 0 ? fragrance : null;
        })
    );

    return checked.filter((f): f is Fragrance => f !== null).slice(0, MAX_INTENTIONS);
};
