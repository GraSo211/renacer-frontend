import { PageHeading } from "@/components/ui/PageHeading";
import { getPaginatedProducts } from "@/actions/products/getPaginatedProducts";
import { auth } from "@/auth.config";
import Pagination from "@/components/utilComponents/Pagination";
import { Badge } from "@/components/ui/Badge";
import { PromoStatusChips } from "@/components/adminComponents/productsComponents/PromoStatusChips";
import { formatPrice } from "@/services/formatPrice";
import { displayPrice } from "@/lib/productPromo";
import type { ProductPage, Promo } from "@/types/product";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { StockEditor } from "@/components/adminComponents/productsComponents/StockEditor";

import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = {
    title: "Productos",
};

interface Res {
    products?: ProductPage;
    ok: boolean;
}

const TABS: { label: string; promo?: Promo }[] = [
    { label: "Todos" },
    { label: "En oferta", promo: "OFERTA" },
    { label: "Nuevos", promo: "NUEVO" },
];

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function page({ searchParams }: Props) {
    const size = 10;
    const params = await searchParams;
    const page = params.page ?? 0;
    const promo = TABS.find((t) => t.promo && t.promo === params.promo)?.promo;
    const res: Res = await getPaginatedProducts(size, Number(page), promo);
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        redirect("/auth/login");
    }
    const products: ProductPage = res.products!;
    return (
        <main className="flex flex-col p-4 gap-5">
            <div className="flex justify-between items-center">
                <PageHeading eyebrow="Administración" title="Productos" className="mb-0" />
                <Link href={"/admin/producto/new"}>
                    <Button>Nuevo Producto</Button>
                </Link>
            </div>

            <nav aria-label="Filtrar productos" className="flex flex-wrap gap-2">
                {TABS.map((tab) => {
                    const active = tab.promo === promo;
                    return (
                        <Link
                            key={tab.label}
                            href={tab.promo ? `/admin/productos?promo=${tab.promo}` : "/admin/productos"}
                            aria-current={active ? "page" : undefined}
                            className={clsx(
                                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                                active ? "border-amber-500 bg-amber-500 text-white" : "border-cream-300 text-ink hover:bg-cream-200"
                            )}
                        >
                            {tab.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="flex flex-col h-full items-center gap-3 overflow-x-auto rounded-card bg-night-card p-4 shadow-soft border border-cream-200">
                <table className="min-w-full">
                    <thead className="bg-cream-100 border-b border-cream-200">
                        <tr>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Imagen</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Nombre</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Categoría</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Precio</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Stock</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Estado</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Destacado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.content.length === 0 && (
                            <tr>
                                <td colSpan={7} className="px-6 py-10 text-center text-sm text-ink-soft">
                                    {promo === "OFERTA" ? "No hay productos con oferta vigente." : promo === "NUEVO" ? "No hay productos nuevos." : "Todavía no hay productos."}
                                </td>
                            </tr>
                        )}
                        {products.content.map((product) => (
                            <tr key={product.id} className="border-b border-white/5 transition duration-300 ease-in-out hover:bg-white/[0.03]">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <Link href={`/admin/producto/${product.slug}`}>
                                        <Image width={1000} height={1000} src={product.images[0]} alt={product.name} className="object-cover h-20 w-20 rounded-lg" />
                                    </Link>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-ink">
                                    <Link className="hover:underline hover:text-amber-300" href={`/admin/producto/${product.slug}`}>
                                        {product.name}
                                    </Link>
                                </td>
                                <td className="text-sm text-ink-soft px-6 py-4 whitespace-nowrap">{product.category === "MOLDE" ? "Molde" : "Envase"}</td>
                                <td className="text-sm text-ink px-6 py-4 whitespace-nowrap font-bold">
                                    {product.onSale ? (
                                        <span className="flex flex-col">
                                            <span className="text-terracotta-600">{formatPrice(displayPrice(product))}</span>
                                            <span className="text-xs text-ink-soft/60 line-through">{formatPrice(product.price)}</span>
                                        </span>
                                    ) : (
                                        formatPrice(product.price)
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <StockEditor productId={product.id} stock={product.stock ?? 0} name={product.name} />
                                        {product.stock === 0 && <Badge tone="neutral" className="bg-brown-800 text-white">AGOTADO</Badge>}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <PromoStatusChips product={product} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {product.featured ? (
                                        <Badge tone="sage">Sí</Badge>
                                    ) : (
                                        <span className="text-sm text-ink-soft/50">—</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Pagination totalPages={products.totalPages} firstPage={products.first} lastPage={products.last} />
            </div>
        </main>
    );
}
