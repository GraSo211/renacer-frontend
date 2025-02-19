
interface Producto {
    id: string;
    name: string;
    category: string;
    description: string;
    images: string[];
    price: number;
}



import FilterProducts from "../components/productComponents/FilterProducts";
import { ProductGrid } from "../components/productComponents/ProductGrid";

export default async function Page() {

    const productos:Producto[] = await fetch("http://localhost:3000/api/products/")
    .then((response)=> response.json())
    .then((data)=>{return data})

    return (
        <div className="bg-green-500  flex grow h-full flex-col items-center  ">
            <div className="relative flex flex-col justify-center items-center   xl:w-[60%] ">
                <FilterProducts></FilterProducts>
            </div>

            <ProductGrid products={productos}></ProductGrid>
        </div>
    );
}
