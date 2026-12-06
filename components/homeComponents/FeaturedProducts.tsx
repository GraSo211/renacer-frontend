import Link from "next/link";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import { SectionHeading } from "./SectionHeading";
import { getFeaturedProducts } from "@/actions/products/getFeaturedProducts";
import { getProducts } from "@/actions/products/getProducts";
import type { Product } from "@/types/product";

export async function FeaturedProducts() {
    const res = await getFeaturedProducts(0, 4);
    const featured: Product[] = res.ok && res.products?.content ? res.products.content : [];

    // Si no hay destacados cargados, la portada igual muestra velas.
    // Sin sort: el backend todavía no admite ordenar por created_at (responde 403).
    let products = featured;
    if (products.length === 0) {
        const latest = await getProducts({ size: 4, page: 0 });
        products = latest.ok && latest.products?.content ? latest.products.content : [];
    }
    if (products.length === 0) return null;

    const heading =
        featured.length > 0
            ? { eyebrow: "Favoritos", title: "Los más elegidos", description: "Las velas que más eligen para regalar y regalarse." }
            : { eyebrow: "Tienda", title: "Nuestras velas", description: "Hechas a mano, una por una. Elegí la tuya y llevá calidez a tu casa." };

    return (
        <section className="w-full px-4 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    tone="light"
                    eyebrow={heading.eyebrow}
                    title={heading.title}
                    description={heading.description}
                />
                <div className="mt-10">
                    <ProductGrid products={products} tone="light" columnsClassName="grid-cols-2 lg:grid-cols-4" />
                </div>
                <div className="mt-12 text-center">
                    <Link
                        href="/productos"
                        className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#2b211a]/60 px-8 font-medium text-[#2b211a] transition-colors hover:bg-[#2b211a] hover:text-[#f6efe4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b6b2f]"
                    >
                        Ver toda la tienda
                    </Link>
                </div>
            </div>
        </section>
    );
}
