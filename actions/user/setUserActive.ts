"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const setUserActive = async (id: string, active: boolean) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser administrador." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/users/${id}/active/${active}`, {
            method: "PUT",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!res.ok) {
            // 400: el backend explica por qué (cuenta propia o último administrador).
            const body = res.status === 400 ? await res.json().catch(() => null) : null;
            return { ok: false, message: body?.message ?? "No se pudo cambiar el estado de la cuenta." };
        }

        revalidatePath("/admin/usuarios");
        return { ok: true };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No se pudo cambiar el estado de la cuenta." };
    }
};
