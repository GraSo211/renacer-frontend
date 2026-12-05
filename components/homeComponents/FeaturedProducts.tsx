import Link from "next/link";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import { SectionHeading } from "./SectionHeading";
import { getFeaturedProducts } from "@/actions/products/getFeaturedProducts";

export async function FeaturedProducts() {
    const res = await getFeaturedProducts(0, 6);
    const products = res.ok && res.products ? res.products.content : [];

    if (!products || products.length === 0) return null;

    return (
        <section className="w-full px-4 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    tone="light"
                    eyebrow="Favoritos"
                    title="Los más elegidos"
                    description="Las velas que más eligen para regalar y regalarse."
                />
                <div className="mt-10">
                    <ProductGrid products={products} tone="light" />
                </div>
                <div className="mt-12 text-center">
                    <Link
                        href="/productos"
                        className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#2b211a]/60 px-8 font-medium text-[#2b211a] transition-colors hover:bg-[#2b211a] hover:text-[#f6efe4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                    >
                        Ver toda la tienda
                    </Link>
                </div>
            </div>
        </section>
    );
}
