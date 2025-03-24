import { getPaginatedProducts } from "@/actions/products/getPaginatedProducts";
import { auth } from "@/auth.config";
import Pagination from "@/components/utilComponents/Pagination";

import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = {
    title: "Pedidos",
};

interface ProductPageable {
    content: Product[];
    pageable: undefined;
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: undefined;
    numberOfElements: number;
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
        <main className="flex  flex-col p-4 gap-5">
            <div className=" flex justify-between items-center ">
                <h1 className={`font-bold text-2xl 2xl:text-4xl   `}>Productos</h1>
                <span>
                    <Link href={"/admin/producto/new"} className=" bg-blue-500 hover:bg-blue-600 p-3 rounded-sm text-white font-semibold">Nuevo Producto</Link>
                </span>
            </div>

            <div className=" flex flex-col items-center gap-3">
                <table className="min-w-full  ">
                    <thead className="bg-gray-200 border-b">
                        <tr>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Imagen
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Nombre
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Categoria
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Descripcion
                            </th>

                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Precio
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.content.map((product) => (
                            <tr key={product.id} className="bg-white border-b transition duration-300 ease-in-out hover:bg-gray-100">
                                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                                    <Link href={`/admin/producto/${product.slug}`}>
                                        <Image width={1000} height={1000} src={product.images[0]} alt={product.name} className="object-cover h-20 w-20"></Image>
                                    </Link>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 ">
                                    <Link className="hover:underline" href={`/admin/producto/${product.slug}`}>
                                        {product.name}
                                    </Link>
                                </td>
                                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">{product.category}</td>
                                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">{product.description}</td>
                                <td className="text-sm text-gray-900 px-6 py-4 whitespace-nowrap font-bold">$ {product.price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Pagination totalPages={products.totalPages} firstPage={products.first} lastPage={products.last}></Pagination>
            </div>
        </main>
    );
}
