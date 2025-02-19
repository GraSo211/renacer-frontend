
interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    images: string[];
    price: number;
}

interface ProductPageable {
    content: Product[];
    pageable:any;
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: any;
    numberOfElements: number;
    first: boolean;
    empty: boolean;

}

interface Props{
    searchParams:Promise<{[key: string]: string | string[] | undefined}>
}

import FilterProducts from "../components/productComponents/FilterProducts";
import { ProductGrid } from "../components/productComponents/ProductGrid";
import Pagination from "../components/utilComponents/Pagination";

export default async function Page({searchParams}:Props) {

    const size = 9;
    const page= (await searchParams).page ?? 0;
    console.log(page)


    const productos:ProductPageable = await fetch(`http://localhost:3000/api/products/?size=${size}&page=${page}`)
    .then((response)=> response.json())
    .then((data)=>{return data})

    return (
        <main className="flex  flex-col items-center mb-5  ">
            <div className="relative flex flex-col justify-center items-center   xl:w-[60%] ">
                <FilterProducts></FilterProducts>
            </div>

            <ProductGrid products={productos.content}></ProductGrid>

            <Pagination totalPages={productos.totalPages } firstPage={productos.first} lastPage={productos.last}></Pagination>
        </main>
    );
}
