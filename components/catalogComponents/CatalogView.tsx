import { getFragrances } from "@/actions/fragrances/getFragrances";
import { getProducts } from "@/actions/products/getProducts";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { PAGE_SIZE, toProductQuery, type CatalogFilters } from "@/lib/catalogFilters";
import type { Fragrance, ProductPage } from "@/types/product";
import { CatalogFiltersPanel } from "./CatalogFiltersPanel";
import { CatalogProvider } from "./CatalogContext";
import { CatalogResults } from "./CatalogResults";

interface Props {
    filters: CatalogFilters;
    title: string;
    description: string;
    breadcrumbs: Crumb[];
    /** Categoría de la ruta /productos/<slug>, si se está en una. */
    routeCategory?: string;
}

/** Página de catálogo compartida por /productos y /productos/[category]. */
export async function CatalogView({ filters, title, description, breadcrumbs, routeCategory }: Props) {
    // Todas las tandas vistas en una sola consulta: ?page=2 → los primeros 36 productos.
    const [res, fragrancesRes]: [{ ok: boolean; products?: ProductPage }, { ok: boolean; fragrances?: Fragrance[] }] = await Promise.all([
        getProducts(toProductQuery(filters, 0, PAGE_SIZE * (filters.page + 1))),
        getFragrances(),
    ]);
    const products = res.products?.content ?? [];
    const total = res.products?.totalElements ?? 0;

    return (
        <div className="flex-1 bg-cream-50 text-ink">
            {/* Banner */}
            <section className="border-b border-cream-200 bg-cream-100">
                <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-12 text-center sm:py-16">
                    <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
                    <span className="mt-3 block h-px w-12 bg-amber-400" aria-hidden="true"></span>
                    <p className="mt-4 max-w-xl text-ink-soft">{description}</p>
                    <div className="mt-5 [&_nav]:mb-0 [&_ol]:justify-center">
                        <Breadcrumbs items={breadcrumbs} />
                    </div>
                </div>
            </section>

            <CatalogProvider filters={filters} routeCategory={routeCategory} fragrances={fragrancesRes.fragrances ?? []}>
                <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-[240px_1fr] lg:gap-10">
                    <aside className="hidden lg:block" aria-labelledby="catalog-filters-title">
                        <h2 id="catalog-filters-title" className="mb-5 border-b border-cream-200 pb-4 text-lg font-bold text-ink">
                            Filtrar productos
                        </h2>
                        <CatalogFiltersPanel />
                    </aside>

                    <CatalogResults initialProducts={products} total={total} failed={!res.ok} />
                </main>
            </CatalogProvider>
        </div>
    );
}
