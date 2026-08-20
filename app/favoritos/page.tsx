"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/services/stores/wishlist";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import { ProductGridSkeleton } from "@/components/productComponents/ProductGridSkeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { getProducts } from "@/actions/products/getProducts";
import type { Product } from "@/types/product";

export default function FavoritosPage() {
    const ids = useWishlist((state) => state.ids);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            setLoading(true);
            if (ids.length === 0) {
                setProducts([]);
                setLoading(false);
                return;
            }
            const res = await getProducts({ size: 100 });
            if (!cancelled && res.ok && res.products) {
                const all = res.products.content as Product[];
                const idSet = new Set(ids);
                setProducts(all.filter((p) => idSet.has(p.id)));
            }
            if (!cancelled) setLoading(false);
        };
        load();
        return () => {
            cancelled = true;
        };
    }, [ids]);

    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8">
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Favoritos" }]} />

            <div className="mb-8">
                <h1 className="text-2xl 2xl:text-4xl font-bold text-brown-800">Mis Favoritos</h1>
                <span className="mt-2 block h-[3px] w-14 rounded-full bg-amber-400"></span>
            </div>

            {loading ? (
                <ProductGridSkeleton count={6} />
            ) : products.length === 0 ? (
                <EmptyState
                    title="Aún no tenés favoritos"
                    description="Tocá el corazón en cualquier producto para guardarlo acá."
                    action={
                        <Link href="/productos">
                            <Button>Explorar productos</Button>
                        </Link>
                    }
                />
            ) : (
                <ProductGrid products={products} />
            )}
        </main>
    );
}
