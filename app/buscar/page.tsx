import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/ui/PageHeading";
import type { Product } from "@/types/product";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import Pagination from "@/components/utilComponents/Pagination";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchForm } from "@/components/catalogComponents/SearchForm";
import { searchProducts } from "@/actions/products/searchProducts";
import { CATEGORIES } from "@/data/categories";

export const metadata: Metadata = {
    title: "Búsqueda",
    // Las páginas de resultados no aportan al índice; sí se siguen sus enlaces.
    robots: { index: false, follow: true },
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

const browseLinks = [
    ...CATEGORIES.map((c) => ({ href: `/productos/${c.slug}`, label: c.title })),
    { href: "/aromas", label: "Aromas" },
    { href: "/productos", label: "Todos los productos" },
];

function BrowseLinks() {
    return (
        <ul className="flex flex-wrap justify-center gap-2">
            {browseLinks.map((l) => (
                <li key={l.href}>
                    <Link
                        href={l.href}
                        className="inline-flex min-h-11 items-center rounded-full border border-cream-300 px-5 text-sm font-medium text-ink transition-colors hover:bg-cream-200 focus-visible:outline-3 focus-visible:outline-amber-400"
                    >
                        {l.label}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

export default async function Page({ searchParams }: Props) {
    const sp = await searchParams;
    const q = typeof sp.q === "string" ? sp.q.trim() : "";
    const page = Number(sp.page ?? 0);
    const size = 9;

    const res: Res = q ? await searchProducts(q, page, size) : { ok: false };
    const hasResults = res.ok && !!res.products?.content?.length;

    return (
        <div className="flex-1 bg-cream-50 text-ink">
        <main className="mx-auto w-full max-w-7xl px-4 py-8">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Búsqueda" }]} />

            <PageHeading eyebrow="Búsqueda" title={q ? <>Resultados para &ldquo;{q}&rdquo;</> : "Buscar productos"} />

            <SearchForm key={q} id="search-page" defaultValue={q} autoFocus={!q} className="mb-8 max-w-2xl" />

            {!q ? (
                <EmptyState
                    title="¿Qué estás buscando?"
                    description="Podés buscar por nombre, aroma o intención. No hace falta escribirlo perfecto."
                    action={<BrowseLinks />}
                />
            ) : !hasResults ? (
                <EmptyState
                    title={`Sin resultados para "${q}"`}
                    description="Probá con otra palabra o navegá por categorías."
                    action={<BrowseLinks />}
                />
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
        </div>
    );
}
