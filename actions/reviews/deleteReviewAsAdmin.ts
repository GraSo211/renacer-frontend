"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth.config";

export const deleteReviewAsAdmin = async (reviewId: string, productSlug: string) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false as const, message: "Debe ser administrador." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/reviews/${reviewId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!res.ok) return { ok: false as const, message: "No se pudo borrar la reseña." };
        revalidatePath("/admin/resenas");
        revalidatePath(`/producto/${productSlug}`);
        return { ok: true as const };
    } catch (error) {
        console.error(error);
        return { ok: false as const, message: "No se pudo borrar la reseña." };
    }
};
