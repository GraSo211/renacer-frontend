import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalogComponents/CatalogView";
import { getCategoryBySlug } from "@/data/categories";
import { parseCatalogFilters } from "@/lib/catalogFilters";

export const revalidate = 3600;

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const category = getCategoryBySlug((await params).category);
    if (!category) return { title: "Categoría no encontrada" };
    return { title: category.title, description: category.description };
}

/** /productos/envase es la URL canónica del catálogo filtrado por una sola categoría. */
export default async function Page({ searchParams, params }: Props) {
    const category = getCategoryBySlug((await params).category);
    if (!category) notFound();

    const filters = parseCatalogFilters(await searchParams, category.value);

    return (
        <CatalogView
            filters={filters}
            routeCategory={category.value}
            title={category.title}
            description={category.description}
            breadcrumbs={[
                { label: "Inicio", href: "/" },
                { label: "Productos", href: "/productos" },
                { label: category.title },
            ]}
        />
    );
}
