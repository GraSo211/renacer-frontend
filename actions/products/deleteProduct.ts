"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const deleteProduct = async (id: string) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser administrador." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/products/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (res.status === 409) {
            return { ok: false, message: "Este producto está en pedidos y no se puede borrar. Poné su stock en 0 para que figure como agotado." };
        }
        if (!res.ok) return { ok: false, message: "No se pudo borrar el producto." };

        revalidatePath("/admin/productos");
        revalidatePath("/productos", "layout");
        return { ok: true };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No se pudo borrar el producto." };
    }
};
