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
                    eyebrow="Destacados"
                    title="Nuestros favoritos"
                    description="Una selección de velas que nuestros clientes eligen una y otra vez."
                />
                <div className="mt-10">
                    <ProductGrid products={products} />
                </div>
            </div>
        </section>
    );
}
