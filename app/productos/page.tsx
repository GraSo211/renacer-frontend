import type { Metadata } from "next";
import { CatalogView } from "@/components/catalogComponents/CatalogView";
import { parseCatalogFilters } from "@/lib/catalogFilters";

const title = "Velas artesanales: todos los productos";
const description =
    "Comprá velas artesanales de cera de soja hechas a mano: velas en envase y de molde con aromas únicos. Filtrá por categoría, fragancia o precio.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/productos" },
    openGraph: { title, description, url: "/productos" },
    twitter: { title, description },
};

export const revalidate = 3600;

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ searchParams }: Props) {
    const filters = parseCatalogFilters(await searchParams);

    return (
        <CatalogView
            filters={filters}
            title="Todos los productos"
            description="Velas hechas a mano con cera de soja. Filtrá por categoría, aroma o precio."
            breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Productos" }]}
        />
    );
}
