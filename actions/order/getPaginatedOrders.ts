"use server";

import { auth } from "@/auth.config";

export const getPaginatedOrders = async (size: number, page: number) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser administrador." };
    }

    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/orders/paginated?size=${size}&page=${page}`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!response.ok) return { ok: false };

        const orders = await response.json();

        return {
            ok: true,
            orders
        };

    } catch (error) {
        console.error(error)
        return {
            ok: false
        }
    }
};