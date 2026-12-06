"use server";

import { auth } from "@/auth.config";
import { priceOrder } from "@/lib/orderPricing";

interface ProductToOrder {
    productId: string;
    quantity: number;
    color: string;
    aroma: string;
    /** Precio unitario que el cliente vio: si no coincide con el vigente, no se crea el pedido. */
    price: number;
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
    const resProducts = await fetch(`${process.env.BACKEND_URL}/api/products/ids?${requestParam}`, { cache: "no-store" });
    if (!resProducts.ok) {
        return { ok: false, message: "No pudimos confirmar los precios. Probá de nuevo en unos minutos." };
    }
    const dataProducts: Product[] = await resProducts.json();


    // Si el precio vigente cambió desde que el cliente lo vio en el carrito, se frena acá para avisarle.
    // (Los precios y totales del pedido los calcula el backend; el front no los envía.)
    const pricing = priceOrder(products, dataProducts);
    if (!pricing.ok) {
        return { ok: false, message: pricing.message, prices: pricing.prices };
    }


    const dataForOrder = {
        orderItems: products.map((p) => ({
            quantity: p.quantity,
            color: p.color,
            aroma: p.aroma,
            product: p.productId,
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
