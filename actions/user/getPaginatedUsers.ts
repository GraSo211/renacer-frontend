"use server";

import { auth } from "@/auth.config";

export interface UserFilters {
    role?: string;
    q?: string;
}

export const getPaginatedUsers = async (size: number, page: number, filters: UserFilters = {}) => {
    try {
        const session = await auth();
        if (session?.user.role !== "ADMIN") return {
            ok: false,
            message: "Debe ser usuario administrador."
        }

        const params = new URLSearchParams({ size: String(size), page: String(page) });
        if (filters.role) params.set("role", filters.role);
        if (filters.q) params.set("q", filters.q);

        const response = await fetch(`${process.env.BACKEND_URL}/api/users/paginated?${params}`, {
            headers: {
                Authorization: "Bearer " + session.user.jwt
            }
        });
        if (!response.ok) return { ok: false };
        const users = await response.json();

        return {
            ok: true,
            users
        };

    } catch (error) {
        console.error(error)
        return {
            ok: false
        }
    }
}
