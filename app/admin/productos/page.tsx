import { PageHeading } from "@/components/ui/PageHeading";
import { getPaginatedProducts } from "@/actions/products/getPaginatedProducts";
import { auth } from "@/auth.config";
import Pagination from "@/components/utilComponents/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = {
    title: "Productos",
};

interface ProductPageable {
    content: Product[];
    last: boolean;
    totalPages: number;
    totalElements: number;
    number: number;
    first: boolean;
    empty: boolean;
}

interface Res {
    products?: ProductPageable;
    ok: boolean;
}

interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    images: string[];
    price: number;
    salePrice?: number | null;
    stock?: number | null;
    featured?: boolean;
    badge?: "NUEVO" | "OFERTA" | null;
    slug: string;
    created_at: string;
    updated_at: string;
}

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function page({ searchParams }: Props) {
    const size = 10;
    const page = (await searchParams).page ?? 0;
    const res: Res = await getPaginatedProducts(size, Number(page));
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        redirect("/auth/login");
    }
    const products: ProductPageable = res.products!;
    return (
        <main className="flex flex-col p-4 gap-5">
            <div className="flex justify-between items-center">
                <PageHeading eyebrow="Administración" title="Productos" className="mb-0" />
                <Link href={"/admin/producto/new"}>
                    <Button>Nuevo Producto</Button>
                </Link>
            </div>

            <div className="flex flex-col h-full items-center gap-3 overflow-x-auto rounded-card bg-night-card p-4 shadow-soft border border-cream-200">
                <table className="min-w-full">
                    <thead className="bg-cream-100 border-b border-cream-200">
                        <tr>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Imagen</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Nombre</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Categoría</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Precio</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Stock</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Etiqueta</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Destacado</th>
                        </tr>
                    </thead>
                    <tbody>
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
                                    {product.salePrice && product.salePrice < product.price ? (
                                        <span className="flex flex-col">
                                            <span className="text-terracotta-600">$ {product.salePrice}</span>
                                            <span className="text-xs text-ink-soft/60 line-through">$ {product.price}</span>
                                        </span>
                                    ) : (
                                        `$ ${product.price}`
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {product.stock === 0 ? (
                                        <Badge tone="neutral" className="bg-brown-800 text-white">AGOTADO</Badge>
                                    ) : (
                                        <span className="text-sm font-medium text-ink">{product.stock ?? 0}</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {product.badge === "NUEVO" && <Badge tone="amber">NUEVO</Badge>}
                                    {product.badge === "OFERTA" && <Badge tone="terracotta">OFERTA</Badge>}
                                    {!product.badge && <span className="text-sm text-ink-soft/50">—</span>}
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
