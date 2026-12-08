"use server";

import { auth } from "@/auth.config";

export interface OrderFilters {
    status?: string;
    q?: string;
}

export const getPaginatedOrders = async (size: number, page: number, filters: OrderFilters = {}) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser administrador." };
    }

    try {
        const params = new URLSearchParams({ size: String(size), page: String(page) });
        if (filters.status) params.set("status", filters.status);
        if (filters.q) params.set("q", filters.q);

        const response = await fetch(`${process.env.BACKEND_URL}/api/orders/paginated?${params}`, {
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
