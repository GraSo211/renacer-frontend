"use server";

import { getProducts } from "@/actions/products/getProducts";
import type { Promo } from "@/types/product";

export const getPaginatedProducts = async (size: number, page: number, promo?: Promo) => {
    return getProducts({ size, page, promo: promo ? [promo] : undefined });
};
