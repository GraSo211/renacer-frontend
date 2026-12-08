"use server";

import { auth } from "@/auth.config";

export interface OrderProof {
    id: string;
    comprobante: string;
}

/** Comprobantes de transferencia de un pedido. Si el backend no los expone, devuelve una lista vacía. */
export const getOrderProofs = async (orderId: string): Promise<OrderProof[]> => {
    const session = await auth();
    if (!session?.user) return [];

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/orders/id/${orderId}/comprobantes`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
            cache: "no-store",
        });
        if (!res.ok) return [];
        return await res.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};
