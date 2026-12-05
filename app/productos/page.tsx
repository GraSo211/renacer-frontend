import { PageHeading } from "@/components/ui/PageHeading";
import type { Product, ProductFilters } from "@/types/product";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import { ProductFilters as ProductFiltersBar } from "@/components/productComponents/ProductFilters";
import Pagination from "@/components/utilComponents/Pagination";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { getProducts } from "@/actions/products/getProducts";
import { getFragrances } from "@/actions/fragrances/getFragrances";
import { CategoryTabs } from "@/components/catalogComponents/CategoryTabs";
import { getCategoryByValue } from "@/data/categories";
import Link from "next/link";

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

    const activeCategory = getCategoryByValue(filters.category);

    return (
        <div className="flex-1 bg-cream-50 text-ink">
        <main className="mx-auto w-full max-w-7xl px-4 py-8">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Productos" }]} />

            <PageHeading eyebrow="Colección" title="Todos los productos" description="Velas hechas a mano con cera de soja. Filtrá por categoría, aroma o precio." />

            <CategoryTabs active={activeCategory?.slug} />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
                {/* Sidebar de filtros */}
                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <ProductFiltersBar fragrances={fragrances} />
                </aside>

                {/* Resultados */}
                <div className="flex flex-col items-center">
                    {!res.ok || !res.products?.content?.length ? (
                        <EmptyState
                            title="No hay productos para mostrar"
                            description="Probá ajustar los filtros o volver a ver todo el catálogo."
                            action={
                                <Link href="/productos" className="font-semibold text-amber-700 underline-offset-4 hover:underline">
                                    Ver todos los productos
                                </Link>
                            }
                        />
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
