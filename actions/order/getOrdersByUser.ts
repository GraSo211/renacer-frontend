"use server";

import { auth } from "@/auth.config";

export const getOrdersByUser = async () => {
    const session = await auth();

    if (!session?.user) {
        return { ok: false, unauthenticated: true, message: "Debe estar autenticado." };
    }

    let res: Response;
    try {
        res = await fetch(`${process.env.BACKEND_URL}/api/orders/user/${session.user.id}`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
            cache: "no-store",
        });
    } catch {
        return { ok: false, message: "No se pudieron cargar los pedidos." };
    }
    // Token vencido o inválido: hay que volver a iniciar sesión.
    if (res.status === 401) return { ok: false, unauthenticated: true, message: "Su sesión venció." };
    if (!res.ok) {
        console.error(`getOrdersByUser: el backend respondió ${res.status}`);
        return { ok: false, message: "No se pudieron cargar los pedidos." };
    }
    const orders = await res.json();

    return {orders:orders, ok:true};

};
