"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth.config";
import type { Review } from "@/types/review";

interface Input {
    productId: string;
    slug: string;
    rating: number;
    comment: string;
}

export const saveReview = async ({ productId, slug, rating, comment }: Input) => {
    const session = await auth();
    if (!session?.user) {
        return { ok: false as const, message: "Iniciá sesión para dejar tu reseña." };
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return { ok: false as const, message: "Elegí una puntuación de 1 a 5 estrellas." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/reviews/product/${productId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.user.jwt}` },
            body: JSON.stringify({ rating, comment: comment.trim() }),
        });
        if (res.status === 403) {
            return { ok: false as const, message: "Solo quienes compraron este producto pueden reseñarlo." };
        }
        if (!res.ok) return { ok: false as const, message: "No se pudo guardar tu reseña." };
        const review: Review = await res.json();
        revalidatePath(`/producto/${slug}`);
        return { ok: true as const, review };
    } catch (e) {
        console.error(e);
        return { ok: false as const, message: "No se pudo guardar tu reseña." };
    }
};
