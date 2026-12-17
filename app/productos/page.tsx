import type { Metadata } from "next";
import { SHARE_IMAGES } from "@/lib/seo";
import { CatalogView } from "@/components/catalogComponents/CatalogView";
import { parseCatalogFilters } from "@/lib/catalogFilters";

const title = "Velas artesanales: todos los productos";
const description =
    "Comprá velas artesanales de cera de soja hechas a mano: velas en envase y de molde con aromas únicos. Elegí tu aroma favorito al comprar.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/productos" },
    openGraph: { title, description, url: "/productos", images: SHARE_IMAGES },
    twitter: { card: "summary_large_image", title, description, images: SHARE_IMAGES },
};

export const revalidate = 3600;
// El backend en Koyeb (plan gratis) se duerme tras 1 h sin tráfico y tarda en despertar:
// darle a la página hasta 60 s (máximo de Vercel Hobby) en vez de cortar a los 10 s.
export const maxDuration = 60;

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ searchParams }: Props) {
    const filters = parseCatalogFilters(await searchParams);

    return (
        <CatalogView
            filters={filters}
            title="Todos los productos"
            description="Velas hechas a mano con cera de soja. Filtrá por categoría o precio y elegí tu aroma al comprar."
            breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Productos" }]}
        />
    );
}
