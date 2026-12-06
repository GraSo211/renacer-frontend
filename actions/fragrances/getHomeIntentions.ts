"use server";

import type { Fragrance } from "@/types/product";
import { getFragrances } from "./getFragrances";

const MAX_INTENTIONS = 6;

/**
 * Aromas para "¿Qué querés atraer hoy?": solo los que tienen una intención cargada.
 * Todas las velas se pueden pedir en cualquier aroma, así que cada tarjeta lleva al catálogo.
 */
export const getHomeIntentions = async (): Promise<Fragrance[]> => {
    const res = await getFragrances();
    if (!res.ok || !Array.isArray(res.fragrances)) return [];

    return (res.fragrances as Fragrance[]).filter((f) => !!f.intention?.trim()).slice(0, MAX_INTENTIONS);
};
