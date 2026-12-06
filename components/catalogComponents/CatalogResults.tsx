"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getProducts } from "@/actions/products/getProducts";
import { ProductGridItem } from "@/components/productComponents/ProductGridItem";
import { ProductGridSkeleton } from "@/components/productComponents/ProductGridSkeleton";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import { catalogHref, filtersKey, PAGE_SIZE, SORT_OPTIONS, toProductQuery } from "@/lib/catalogFilters";
import type { Product, ProductPage } from "@/types/product";
import { ActiveFilters } from "./ActiveFilters";
import { useCatalog } from "./CatalogContext";
import { FiltersDrawer } from "./FiltersDrawer";

interface Props {
    /** Lo que renderizó el servidor: todas las tandas hasta `filters.page`. */
    initialProducts: Product[];
    total: number;
    failed: boolean;
}

/**
 * Toolbar + grilla + "Cargar más".
 *
 * Cada "Cargar más" pide la tanda siguiente y escribe ?page=N con history.replaceState:
 * no agrega entradas al historial, pero la URL queda al día. Así, al volver con "Atrás"
 * desde un producto, el servidor rearma todas las tandas vistas y el navegador puede
 * restaurar el scroll.
 */
export function CatalogResults({ initialProducts, total, failed }: Props) {
    const { filters, routeCategory, update, isPending } = useCatalog();
    const [products, setProducts] = useState(initialProducts);
    const [page, setPage] = useState(filters.page);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    // Nuevo resultado del servidor (otros filtros, orden o "Atrás") → se descarta lo cargado.
    // Se resetea el estado en vez de remontar con `key`, para no cerrar el drawer de filtros abierto.
    const [source, setSource] = useState(initialProducts);
    if (source !== initialProducts) {
        setSource(initialProducts);
        setProducts(initialProducts);
        setPage(filters.page);
        setLoading(false);
        setError(false);
    }
    const firstNewRef = useRef<number | null>(null);
    const gridRef = useRef<HTMLUListElement>(null);
    const latestFilters = useRef(filters);
    useEffect(() => {
        latestFilters.current = filters;
    }, [filters]);

    const hasMore = products.length < total;

    // Lleva el foco al primer producto nuevo, para que teclado y lector de pantalla sigan desde ahí.
    useEffect(() => {
        if (firstNewRef.current === null) return;
        const link = gridRef.current?.children[firstNewRef.current]?.querySelector<HTMLAnchorElement>("a[href]");
        link?.focus({ preventScroll: true });
        firstNewRef.current = null;
    }, [products]);

    const loadMore = async () => {
        const nextPage = page + 1;
        setLoading(true);
        setError(false);
        const requestedFor = filtersKey(filters);
        const res = await getProducts(toProductQuery(filters, nextPage, PAGE_SIZE));
        // Si mientras tanto cambiaron los filtros, esta tanda ya no corresponde.
        if (requestedFor !== filtersKey(latestFilters.current)) return;
        setLoading(false);
        if (!res.ok || !res.products) {
            setError(true);
            return;
        }
        const batch = (res.products as ProductPage).content;
        const seen = new Set(products.map((p) => p.id));
        firstNewRef.current = products.length;
        setProducts([...products, ...batch.filter((p) => !seen.has(p.id))]);
        setPage(nextPage);
        window.history.replaceState(null, "", catalogHref({ ...filters, page: nextPage }, routeCategory));
    };

    const shown = products.length;

    return (
        <div className="flex flex-col gap-5">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-ink-soft" aria-live="polite">
                    {total > 0 ? (
                        <>
                            Mostrando <span className="font-semibold text-ink">1–{shown}</span> de{" "}
                            <span className="font-semibold text-ink">{total}</span> producto{total !== 1 ? "s" : ""}
                        </>
                    ) : (
                        "Sin resultados"
                    )}
                </p>
                <div className="flex items-center gap-2">
                    <FiltersDrawer />
                    <label htmlFor="catalog-sort" className="hidden whitespace-nowrap text-sm text-ink-soft sm:block">
                        Ordenar por
                    </label>
                    <Select
                        id="catalog-sort"
                        value={filters.sort ?? ""}
                        onChange={(e) => update({ sort: e.target.value || undefined })}
                        className="w-auto py-2 text-sm"
                        aria-label="Ordenar productos"
                    >
                        {SORT_OPTIONS.map((o) => (
                            <option key={o.value} value={o.value}>
                                {o.label}
                            </option>
                        ))}
                    </Select>
                </div>
            </div>

            <ActiveFilters />

            {/* Resultados */}
            <div className={`transition-opacity ${isPending ? "opacity-50" : ""}`} aria-busy={isPending}>
                {failed || products.length === 0 ? (
                    <EmptyState
                        title={failed ? "No pudimos cargar los productos" : "No hay productos para mostrar"}
                        description={failed ? "Probá de nuevo en unos minutos." : "Probá quitar algún filtro o volver a ver todo el catálogo."}
                        action={
                            <Link href="/productos" className="font-semibold text-amber-400 underline-offset-4 hover:underline">
                                Ver todos los productos
                            </Link>
                        }
                    />
                ) : (
                    <>
                        <ul ref={gridRef} className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3" aria-label="Productos">
                            {products.map((product) => (
                                <li key={product.id} className="flex">
                                    <ProductGridItem product={product} />
                                </li>
                            ))}
                        </ul>
                        {loading && (
                            <div className="mt-6">
                                <ProductGridSkeleton count={Math.min(3, total - shown)} />
                            </div>
                        )}
                    </>
                )}
            </div>

            {products.length > 0 && (
                <div className="mt-4 flex flex-col items-center gap-3">
                    <p className="text-sm text-ink-soft">
                        Viste {shown} de {total} producto{total !== 1 ? "s" : ""}
                    </p>
                    <div className="h-1 w-48 overflow-hidden rounded-full bg-cream-200" aria-hidden="true">
                        <div className="h-full rounded-full bg-amber-400 transition-[width]" style={{ width: `${Math.min(100, (shown / total) * 100)}%` }} />
                    </div>
                    {error && (
                        <p role="alert" className="text-sm text-terracotta-400">
                            No se pudieron cargar más productos. Probá de nuevo.
                        </p>
                    )}
                    {hasMore && (
                        <Button type="button" variant="outline" onClick={loadMore} loading={loading} className="mt-1 px-10">
                            {loading ? "Cargando…" : "Cargar más"}
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}
