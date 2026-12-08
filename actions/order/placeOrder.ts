"use server";

import { auth } from "@/auth.config";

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
export const placeOrder = async (products: ProductToOrder[], address: Address, couponCode?: string) => {
    const session = await auth();
    if (!session?.user) {
        return {
            ok: false,
            message: "No hay sesion de usuario.",
        };
    }

    // Los precios y totales los calcula el backend. expectedPrice es el precio que vio el cliente:
    // si ya no es el vigente, el backend responde 409 con los precios actuales y no crea el pedido.
    const dataForOrder = {
        orderItems: products.map((p) => ({
            quantity: p.quantity,
            expectedPrice: p.price,
            color: p.color,
            aroma: p.aroma,
            product: p.productId,
        })),

        orderAddress: address,
        // El descuento lo define el cupón en el backend: acá solo viaja el código.
        couponCode: couponCode || undefined,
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
        const error: { message?: string; prices?: Record<string, number> } = await orderRes.json().catch(() => ({}));
        if (orderRes.status === 409 && error.prices) {
            return { ok: false, message: error.message ?? "Cambiaron los precios. Revisá el total antes de confirmar.", prices: error.prices };
        }
        // 400: producto agotado, sin stock suficiente o no disponible; el backend explica cuál.
        if (orderRes.status === 400 && error.message) {
            return { ok: false, message: error.message };
        }
        return { ok: false, message: "No se pudo crear el pedido." };
    }

    const dataOrder = await orderRes.json();

    return {dataOrder, ok:true, message:"Succeed"};
    
};
