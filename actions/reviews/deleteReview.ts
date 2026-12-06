"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth.config";

export const deleteReview = async (reviewId: string, slug: string) => {
    const session = await auth();
    if (!session?.user) {
        return { ok: false as const, message: "Debe estar autenticado." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/reviews/${reviewId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!res.ok) return { ok: false as const, message: "No se pudo borrar la reseña." };
        revalidatePath(`/producto/${slug}`);
        return { ok: true as const };
    } catch (e) {
        console.error(e);
        return { ok: false as const, message: "No se pudo borrar la reseña." };
    }
};
