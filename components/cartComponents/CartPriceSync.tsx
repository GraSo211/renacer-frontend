"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/services/stores/cart";
import { getCartPrices } from "@/actions/products/getCartPrices";

/**
 * El carrito vive en localStorage con el precio del momento en que se agregó.
 * Al abrir carrito o checkout se trae el precio vigente y, si cambió (p. ej. terminó una oferta), se avisa.
 */
export function CartPriceSync() {
    const syncPrices = useCart((s) => s.syncPrices);
    const [changed, setChanged] = useState<string[]>([]);

    useEffect(() => {
        let cancelled = false;

        const sync = async () => {
            const ids = [...new Set(useCart.getState().cart.map((item) => item.id))];
            if (ids.length === 0) return;
            const res = await getCartPrices(ids);
            if (cancelled || !res.ok) return;
            const names = syncPrices(res.prices);
            if (names.length > 0) setChanged(names);
        };

        // Esperar a que el store se rehidrate desde localStorage antes de comparar precios.
        if (useCart.persist.hasHydrated()) {
            sync();
            return () => {
                cancelled = true;
            };
        }
        const unsubscribe = useCart.persist.onFinishHydration(() => sync());
        return () => {
            cancelled = true;
            unsubscribe();
        };
    }, [syncPrices]);

    return (
        <div role="status" aria-live="polite">
            {changed.length > 0 && (
                <p className="mb-4 rounded-card border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-ink">
                    {changed.length === 1
                        ? `El precio de ${changed[0]} se actualizó.`
                        : `Los precios de ${changed.join(", ")} se actualizaron.`}
                </p>
            )}
        </div>
    );
}
