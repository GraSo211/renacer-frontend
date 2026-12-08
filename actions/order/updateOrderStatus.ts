"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";
import type { OrderStatus } from "@/types/order";

export const updateOrderStatus = async (id: string, status: OrderStatus) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser administrador." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/orders/id/${id}/status/${status}`, {
            method: "PUT",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!res.ok) return { ok: false, message: "No se pudo cambiar el estado del pedido." };

        revalidatePath("/admin/pedidos");
        revalidatePath(`/pedidos/${id}`);
        return { ok: true };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No se pudo cambiar el estado del pedido." };
    }
};
