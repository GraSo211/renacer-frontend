"use server";

import { auth } from "@/auth.config";
import type { MyReview } from "@/types/review";

export const getMyReview = async (productId: string) => {
    const session = await auth();
    if (!session?.user) {
        return { ok: false as const, message: "Debe estar autenticado." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/reviews/product/${productId}/me`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
            cache: "no-store",
        });
        if (!res.ok) return { ok: false as const, message: "No se pudo cargar tu reseña." };
        const data: MyReview = await res.json();
        return { ok: true as const, ...data };
    } catch (e) {
        console.error(e);
        return { ok: false as const, message: "No se pudo cargar tu reseña." };
    }
};
