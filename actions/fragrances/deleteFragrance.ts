"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const deleteFragrance = async (id: number) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser administrador." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/fragrances/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (res.status === 409) {
            return { ok: false, message: "Este aroma lo usan productos. Quitáselo a esos productos antes de borrarlo." };
        }
        if (!res.ok) return { ok: false, message: "No se pudo borrar el aroma." };

        revalidatePath("/admin/aromas");
        revalidatePath("/productos", "layout");
        return { ok: true };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No se pudo borrar el aroma." };
    }
};
