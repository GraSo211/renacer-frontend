import { getProductsByCategory } from "@/actions/products/getProductsByCategory";
import { ProductGrid } from "@/components/productComponents/ProductGrid";
import Pagination from "@/components/utilComponents/Pagination";

export const revalidate = 3600;

interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    images: string[];
    price: number;
    slug: string;
}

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
    ok: boolean;
    products?: ProductPageable;
}

export const metadata = {
    title: "Productos",
};

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    params: Promise<{ category: string }>;
}

export default async function Page({ searchParams, params }: Props) {
    const { category }: { category: string } = await params;
    console.log(category);
    const size = 9;
    const page = (await searchParams).page ?? 0;

    const res: Res = await getProductsByCategory(category, size, page as number);

    return (
        <main className="flex flex-col items-center mb-5 px-4">
            <h1 className="font-bold text-2xl 2xl:text-4xl text-left w-full xl:w-[60%] mb-1 text-brown-800">
                Productos &gt; {category.charAt(0).toUpperCase() + category.slice(1)}
            </h1>
            <div className="bg-amber-300 w-full xl:w-[60%] h-[3px] rounded-full mb-8"></div>
            {!res.ok ? (
                <span className="w-full grid h-full place-content-center text-ink-soft">No hay productos para mostrar.</span>
            ) : (
                <>
                    <ProductGrid products={res.products!.content} />

                    <Pagination totalPages={res.products!.totalPages} firstPage={res.products!.first} lastPage={res.products!.last} />
                </>
            )}
        </main>
    );
}
