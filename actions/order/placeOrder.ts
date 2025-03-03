"use server";

import { auth } from "@/auth.config";


interface ProductToOrder{
    productId: string,
    quantity: number,
    color: string,
    aroma: string,

}

interface Address {
    nombre: string;
    apellido: string;
    direccion: string;
    codigoPostal: string;
    ciudad: string;
    provincia: string;
    pais: string;
    telefono: string;
}
interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    images: string[];
    slug: string;
}

export const placeOrder = async (products: ProductToOrder[], address: Address)=>{
    const session = await auth();
    const userId = session?.user.id;
    if(!userId){
        return{
            ok:false,
            message:"No hay sesison de usuario."
        }
    }
    console.log(products,address,userId)
    const ids:string[] = products.map((p)=>{return p.productId})
    let requestParam:string ="";
    ids.map((id)=>{requestParam+="ids="+id+"&"})
    const resProducts = await fetch(`http://localhost:3000/api/products/ids?${requestParam}`);

    const dataProducts:Product[] = await resProducts.json();

    const itemsInOrder = products.reduce((count, p)=> count+ p.quantity ,0)

    const { subTotal, tax, total} = products.reduce( (totals, item) => {
        const productQuantity = item.quantity;
        const product = dataProducts.find(product=>product.id === item.productId);

        if(!product) throw new Error(`${item.productId} no existe.`);
        const subTotal = product.price * productQuantity;
        totals.subTotal += subTotal;
        totals.tax += subTotal *0.15;
        totals.total += subTotal * 1.15;

        return totals;

    },{subTotal:0, tax:0, total:0 })

    

    return {
        ok:false,
        message:""
    }
}