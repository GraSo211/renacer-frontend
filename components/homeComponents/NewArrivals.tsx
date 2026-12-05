import Link from "next/link";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import { SectionHeading } from "./SectionHeading";
import { Button } from "@/components/ui/Button";
import { getProducts } from "@/actions/products/getProducts";

export async function NewArrivals() {
    const res = await getProducts({ sort: "newest", size: 4, page: 0 });
    const products = res.ok && res.products ? res.products.content : [];

    if (!products || products.length === 0) return null;

    return (
        <section className="w-full border-y border-white/5 bg-cream-100 px-4 py-16">
            <div className="mx-auto max-w-6xl">
                <SectionHeading eyebrow="Novedades" title="Recién llegados" description="Los últimos aromas y velas que se sumaron a nuestra colección." />
                <div className="mt-10">
                    <ProductGrid products={products} />
                </div>
                <div className="mt-10 text-center">
                    <Link href="/productos?sort=newest">
                        <Button variant="outline">Ver todas las novedades</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
