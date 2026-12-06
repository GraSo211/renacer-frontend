"use server";

/** Precio final vigente (con oferta si aplica) de cada producto, para corregir carritos guardados. */
export const getCartPrices = async (ids: string[]): Promise<{ ok: boolean; prices: Record<string, number> }> => {
    if (ids.length === 0) return { ok: true, prices: {} };
    try {
        const params = new URLSearchParams();
        ids.forEach((id) => params.append("ids", id));
        const res = await fetch(`${process.env.BACKEND_URL}/api/products/ids?${params.toString()}`, { cache: "no-store" });
        if (!res.ok) return { ok: false, prices: {} };

        const products: { id: string; finalPrice: number }[] = await res.json();
        const prices: Record<string, number> = {};
        products.forEach((p) => {
            if (typeof p.finalPrice === "number") prices[p.id] = p.finalPrice;
        });
        return { ok: true, prices };
    } catch (error) {
        console.error(error);
        return { ok: false, prices: {} };
    }
};
