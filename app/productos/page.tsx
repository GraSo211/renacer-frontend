import type { Metadata } from "next";
import { CatalogView } from "@/components/catalogComponents/CatalogView";
import { parseCatalogFilters } from "@/lib/catalogFilters";

export const metadata: Metadata = {
    title: "Productos",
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
