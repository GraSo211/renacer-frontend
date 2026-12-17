import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalogComponents/CatalogView";
import { getCategoryBySlug } from "@/data/categories";
import { parseCatalogFilters } from "@/lib/catalogFilters";
import { SHARE_IMAGES, breadcrumbJsonLd, noIndex, truncate } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const revalidate = 3600;
// El backend en Koyeb (plan gratis) se duerme tras 1 h sin tráfico y tarda en despertar:
// darle a la página hasta 60 s (máximo de Vercel Hobby) en vez de cortar a los 10 s.
export const maxDuration = 60;

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const category = getCategoryBySlug((await params).category);
    if (!category) return { title: "Categoría no encontrada", robots: noIndex };
    const url = `/productos/${category.slug}`;
    const description = truncate(`${category.description} Velas artesanales de cera de soja con aromas únicos. Comprá online en Renacer.`);
    return {
        title: `${category.title} artesanales`,
        description,
        alternates: { canonical: url },
        openGraph: { title: category.title, description, url, images: SHARE_IMAGES },
        twitter: { card: "summary_large_image", title: category.title, description, images: SHARE_IMAGES },
    };
}

/** /productos/envase es la URL canónica del catálogo filtrado por una sola categoría. */
export default async function Page({ searchParams, params }: Props) {
    const category = getCategoryBySlug((await params).category);
    if (!category) notFound();

    const filters = parseCatalogFilters(await searchParams, category.value);

    return (
        <>
        <JsonLd
            data={breadcrumbJsonLd([
                { name: "Inicio", path: "/" },
                { name: "Productos", path: "/productos" },
                { name: category.title, path: `/productos/${category.slug}` },
            ])}
        />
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
        </>
    );
}
