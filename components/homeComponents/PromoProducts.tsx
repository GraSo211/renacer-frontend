import Link from "next/link";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import { SectionHeading } from "./SectionHeading";
import { getProducts } from "@/actions/products/getProducts";
import type { Product, Promo } from "@/types/product";

const COPY: Record<Promo, { eyebrow: string; title: string; description: string; link: string }> = {
    OFERTA: {
        eyebrow: "Ofertas",
        title: "Precios especiales por tiempo limitado",
        description: "Aprovechá antes de que terminen.",
        link: "Ver todas las ofertas",
    },
    NUEVO: {
        eyebrow: "Novedades",
        title: "Recién salidas del taller",
        description: "Lo último que encendimos, hecho a mano.",
        link: "Ver novedades",
    },
};

/** Sección de la portada con productos en oferta o nuevos. No se muestra si no hay ninguno. */
export async function PromoProducts({ promo }: { promo: Promo }) {
    // Solo con stock: mostrar una oferta o novedad que no se puede comprar frustra.
    const res = await getProducts({ promo: [promo], availability: ["IN_STOCK"], size: 4, page: 0 });
    const products: Product[] = res.ok && res.products?.content ? res.products.content : [];
    if (products.length === 0) return null;

    const copy = COPY[promo];
    return (
        <section className="w-full px-4 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl">
                <SectionHeading tone="light" eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
                <div className="mt-10">
                    <ProductGrid products={products} tone="light" columnsClassName="grid-cols-2 lg:grid-cols-4" />
                </div>
                <div className="mt-12 text-center">
                    <Link
                        href={`/productos?promo=${promo}`}
                        className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#2b211a]/60 px-8 font-medium text-[#2b211a] transition-colors hover:bg-[#2b211a] hover:text-[#f6efe4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b6b2f]"
                    >
                        {copy.link}
                    </Link>
                </div>
            </div>
        </section>
    );
}
