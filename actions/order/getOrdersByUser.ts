"use server";

import { auth } from "@/auth.config";

export const getOrdersByUser = async () => {
    const session = await auth();

    if (!session?.user) {
        return { ok: false, message: "Debe estar autenticado." };
    }

    const res = await fetch(`${process.env.BACKEND_URL}/api/orders/user/${session.user.id}`, {
        headers: { Authorization: `Bearer ${session.user.jwt}` },
    });
    if (!res.ok) return { ok: false, message: "No se pudieron cargar los pedidos." };
    const orders = await res.json();

    return {orders:orders, ok:true};

};
