import { PageHeading } from "@/components/ui/PageHeading";
import type { Product } from "@/types/product";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import Pagination from "@/components/utilComponents/Pagination";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { searchProducts } from "@/actions/products/searchProducts";

export const metadata = {
    title: "Búsqueda",
};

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
}

export default async function Page({ searchParams }: Props) {
    const sp = await searchParams;
    const q = typeof sp.q === "string" ? sp.q : "";
    const page = Number(sp.page ?? 0);
    const size = 9;

    const res: Res = q ? await searchProducts(q, page, size) : { ok: false };

    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Búsqueda" }]} />

            <PageHeading eyebrow="Búsqueda" title={q ? <>Resultados para &ldquo;{q}&rdquo;</> : "Buscar productos"} />

            {!q ? (
                <EmptyState title="Escribí algo para buscar" description="Usá el buscador para encontrar velas, aromas y más." />
            ) : !res.ok ? (
                <EmptyState title={`Sin resultados para "${q}"`} description="Probá con otros términos o navegá por categorías." />
            ) : (
                <div className="flex flex-col items-center">
                    <p className="mb-4 w-full text-sm text-ink-soft">
                        {res.products!.totalElements} resultado{res.products!.totalElements !== 1 ? "s" : ""}
                    </p>
                    <ProductGrid products={res.products!.content} />
                    <Pagination totalPages={res.products!.totalPages} firstPage={res.products!.first} lastPage={res.products!.last} />
                </div>
            )}
        </main>
    );
}
