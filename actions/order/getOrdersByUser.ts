"use server";

import { auth } from "@/auth.config";

export const getOrdersByUser = async () => {
    const session = await auth();

    if (!session?.user) {
        return { ok: false, message: "Debe estar autenticado." };
    }

    const res = await fetch(`http://localhost:3000/api/orders/user/${session.user.id}`);
    const orders = await res.json();

    return {orders:orders, ok:true};

};
