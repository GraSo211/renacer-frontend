import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/ui/PageHeading";
import type { Fragrance, Product, ProductFilters } from "@/types/product";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import { ProductFilters as ProductFiltersBar } from "@/components/productComponents/ProductFilters";
import Pagination from "@/components/utilComponents/Pagination";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { CategoryTabs } from "@/components/catalogComponents/CategoryTabs";
import { getProducts } from "@/actions/products/getProducts";
import { getFragrances } from "@/actions/fragrances/getFragrances";
import { getCategoryBySlug } from "@/data/categories";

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

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const category = getCategoryBySlug((await params).category);
    if (!category) return { title: "Categoría no encontrada" };
    return { title: category.title, description: category.description };
}

export default async function Page({ searchParams, params }: Props) {
    const category = getCategoryBySlug((await params).category);
    if (!category) notFound();

    const sp = await searchParams;
    const size = 9;
    const page = Number(sp.page ?? 0);

    const filters: ProductFilters = {
        size,
        page,
        category: category.value,
    };
    if (sp.minPrice) filters.minPrice = Number(sp.minPrice);
    if (sp.maxPrice) filters.maxPrice = Number(sp.maxPrice);
    if (sp.fragranceId) filters.fragranceId = Number(sp.fragranceId);
    if (sp.sort) filters.sort = String(sp.sort);

    const [res, fragrancesRes]: [Res, { ok: boolean; fragrances?: Fragrance[] }] = await Promise.all([getProducts(filters), getFragrances()]);
    const fragrances = fragrancesRes.fragrances ?? [];

    return (
        <div className="flex-1 bg-cream-50 text-ink">
        <main className="mx-auto w-full max-w-7xl px-4 py-8">
            <Breadcrumbs
                items={[
                    { label: "Inicio", href: "/" },
                    { label: "Productos", href: "/productos" },
                    { label: category.title },
                ]}
            />

            <PageHeading eyebrow="Colección" title={category.title} description={category.description} />

            <CategoryTabs active={category.slug} />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <ProductFiltersBar fragrances={fragrances} category={category.value} showCategory={false} />
                </aside>

                <div className="flex flex-col items-center">
                    {!res.ok || !res.products?.content?.length ? (
                        <EmptyState
                            title="No hay productos para mostrar"
                            description="Probá ajustar los filtros o mirá el resto del catálogo."
                            action={
                                <Link href="/productos" className="font-semibold text-amber-700 underline-offset-4 hover:underline">
                                    Ver todos los productos
                                </Link>
                            }
                        />
                    ) : (
                        <>
                            <p className="mb-4 w-full text-sm text-ink-soft">
                                {res.products.totalElements} producto{res.products.totalElements !== 1 ? "s" : ""}
                            </p>
                            <ProductGrid products={res.products.content} />
                            <Pagination totalPages={res.products.totalPages} firstPage={res.products.first} lastPage={res.products.last} />
                        </>
                    )}
                </div>
            </div>
        </main>
        </div>
    );
}
