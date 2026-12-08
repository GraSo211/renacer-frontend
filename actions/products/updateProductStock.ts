"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const updateProductStock = async (id: string, stock: number) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser administrador." };
    }
    if (!Number.isInteger(stock) || stock < 0) {
        return { ok: false, message: "El stock tiene que ser un número entero, 0 o más." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/products/${id}/stock/${stock}`, {
            method: "PUT",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!res.ok) return { ok: false, message: "No se pudo actualizar el stock." };

        revalidatePath("/admin/productos");
        revalidatePath("/admin");
        revalidatePath("/productos", "layout");
        revalidatePath("/producto", "layout");
        return { ok: true };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No se pudo actualizar el stock." };
    }
};
