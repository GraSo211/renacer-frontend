import type { Product, ProductFilters } from "@/types/product";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import { ProductFilters as ProductFiltersBar } from "@/components/productComponents/ProductFilters";
import Pagination from "@/components/utilComponents/Pagination";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { getProducts } from "@/actions/products/getProducts";
import { getFragrances } from "@/actions/fragrances/getFragrances";

export const revalidate = 3600;

interface ProductPageable {
    content: Product[];
    last: boolean;
    totalPages: number;
    totalElements: number;
    number: number;
    first: boolean;
    empty: boolean;
}

interface Res {
    ok: boolean;
    products?: ProductPageable;
}

export const metadata = {
    title: "Productos",
};

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ searchParams }: Props) {
    const sp = await searchParams;
    const size = 9;
    const page = Number(sp.page ?? 0);

    const filters: ProductFilters = {
        size,
        page,
    };
    if (sp.category) filters.category = String(sp.category);
    if (sp.minPrice) filters.minPrice = Number(sp.minPrice);
    if (sp.maxPrice) filters.maxPrice = Number(sp.maxPrice);
    if (sp.fragranceId) filters.fragranceId = Number(sp.fragranceId);
    if (sp.sort) filters.sort = String(sp.sort);

    const [res, fragrancesRes]: [Res, { ok: boolean; fragrances?: import("@/types/product").Fragrance[] }] = await Promise.all([getProducts(filters), getFragrances()]);
    const fragrances = fragrancesRes.fragrances ?? [];

    return (
        <div className="home-theme flex-1 bg-cream-50 text-ink">
        <main className="mx-auto w-full max-w-7xl px-4 py-8">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Productos" }]} />

            <div className="mb-8">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-amber-300">Colección</span>
                <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">Productos</h1>
                <span className="mt-3 block h-px w-12 bg-amber-400"></span>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
                {/* Sidebar de filtros */}
                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <ProductFiltersBar fragrances={fragrances} />
                </aside>

                {/* Resultados */}
                <div className="flex flex-col items-center">
                    {!res.ok ? (
                        <EmptyState title="No hay productos para mostrar" description="Probá ajustar los filtros de búsqueda." />
                    ) : (
                        <>
                            <p className="mb-4 w-full text-sm text-ink-soft">
                                {res.products!.totalElements} producto{res.products!.totalElements !== 1 ? "s" : ""}
                            </p>
                            <ProductGrid products={res.products!.content} />
                            <Pagination totalPages={res.products!.totalPages} firstPage={res.products!.first} lastPage={res.products!.last} />
                        </>
                    )}
                </div>
            </div>
        </main>
        </div>
    );
}
