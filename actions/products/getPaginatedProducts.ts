"use server";

import { getProducts } from "@/actions/products/getProducts";

export const getPaginatedProducts = async (size: number, page: number) => {
    return getProducts({ size, page });
};
