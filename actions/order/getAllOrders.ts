"use server";

import { auth } from "@/auth.config";
import type { AdminOrder } from "@/types/order";

/** Todos los pedidos (solo admin). Sirve para el resumen y para exportar. */
export const getAllOrders = async (): Promise<{ ok: boolean; orders: AdminOrder[] }> => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") return { ok: false, orders: [] };

    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/orders/`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
            cache: "no-store",
        });
        if (!response.ok) return { ok: false, orders: [] };
        return { ok: true, orders: await response.json() };
    } catch (error) {
        console.error(error);
        return { ok: false, orders: [] };
    }
};
