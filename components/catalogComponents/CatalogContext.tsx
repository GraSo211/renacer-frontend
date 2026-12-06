"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useTransition, type ReactNode } from "react";
import type { Fragrance } from "@/types/product";
import { catalogHref, withFilters, type CatalogFilters } from "@/lib/catalogFilters";

interface CatalogContextValue {
    filters: CatalogFilters;
    /** Categoría fija de la ruta /productos/<slug>, si se está en una. */
    routeCategory?: string;
    fragrances: Fragrance[];
    /** Aplica un cambio de filtros/orden: nueva entrada en el historial, vuelve a la primera tanda. */
    update: (patch: Partial<CatalogFilters>) => void;
    /** Hay una navegación de filtros en curso. */
    isPending: boolean;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({
    filters,
    routeCategory,
    fragrances,
    children,
}: {
    filters: CatalogFilters;
    routeCategory?: string;
    fragrances: Fragrance[];
    children: ReactNode;
}) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const update = useCallback(
        (patch: Partial<CatalogFilters>) => {
            // scroll: false — el usuario está mirando los filtros, no lo mandamos al tope.
            startTransition(() => router.push(catalogHref(withFilters(filters, patch), routeCategory), { scroll: false }));
        },
        [filters, routeCategory, router]
    );

    const value = useMemo(() => ({ filters, routeCategory, fragrances, update, isPending }), [filters, routeCategory, fragrances, update, isPending]);
    return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
    const ctx = useContext(CatalogContext);
    if (!ctx) throw new Error("useCatalog debe usarse dentro de <CatalogProvider>");
    return ctx;
}
