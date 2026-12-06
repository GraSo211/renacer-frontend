"use server";

import { auth } from "@/auth.config";

interface ProductToOrder {
    productId: string;
    quantity: number;
    color: string;
    aroma: string;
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
    /** Precio a cobrar: el de oferta si está vigente. Lo calcula el backend. */
    finalPrice: number;
    images: string[];
    slug: string;
}

export const placeOrder = async (products: ProductToOrder[], address: Address) => {
    const session = await auth();
    if (!session?.user) {
        return {
            ok: false,
            message: "No hay sesion de usuario.",
        };
    }

    // Obtenemos los ids de los productos y los buscamos
    const ids: string[] = products.map((p) => {
        return p.productId;
    });
    let requestParam: string = "";
    ids.map((id) => {
        requestParam += "ids=" + id + "&";
    });
    const resProducts = await fetch(`${process.env.BACKEND_URL}/api/products/ids?${requestParam}`);
    const dataProducts: Product[] = await resProducts.json();


    // Contamos la cantidad de productos.
    const itemsInOrder = products.reduce((count, p) => count + p.quantity, 0);


    // Creamos el subtotal, tax y total
    const { subTotal, tax, total } = products.reduce(
        (totals, item) => {
            const productQuantity = item.quantity;
            const product = dataProducts.find((product) => product.id === item.productId);

            if (!product) throw new Error(`${item.productId} no existe.`);
            // Sin finalPrice (backend desactualizado) no se puede saber qué cobrar: mejor no crear el pedido.
            if (typeof product.finalPrice !== "number") throw new Error(`${item.productId} no tiene precio final.`);
            const subTotal = product.finalPrice * productQuantity;
            totals.subTotal += subTotal;
            totals.tax += subTotal * 0.15;
            totals.total += subTotal * 1.15;

            return totals;
        },
        { subTotal: 0, tax: 0, total: 0 }
    );


    const dataForOrder = {
        itemsInOrder: itemsInOrder,
        subTotal: subTotal,
        tax: tax,
        total: total,
        orderItems: products.map((p) => ({
            quantity: p.quantity,
            color: p.color,
            aroma: p.aroma,
            price: dataProducts.find((product) => product.id === p.productId)?.finalPrice ?? 0,
            product: p.productId
        })),

        orderAddress: address,
    };
    const orderRes = await fetch(`${process.env.BACKEND_URL}/api/orders/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.user.jwt}`,
        },
        body: JSON.stringify(dataForOrder),
    });
    if (!orderRes.ok) {
        return { ok: false, message: "No se pudo crear el pedido." };
    }

    const dataOrder = await orderRes.json();

    return {dataOrder, ok:true, message:"Succeed"};
    
};
