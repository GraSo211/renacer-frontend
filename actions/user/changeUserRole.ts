"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const changeUserRole = async (id: string, role: "ADMIN" | "USER") => {
    try {
        const session = await auth();
        if (session?.user.role !== "ADMIN")
            return {
                ok: false,
                message: "Debe ser usuario administrador.",
            };

        const response = await fetch(`${process.env.BACKEND_URL}/api/users/${id}/role/${role}`, {
            method: "PUT",
            headers:{
                Authorization: "Bearer " + session.user.jwt
            }
        });

        if (!response.ok) {
            return { ok: false, message: "El servidor rechazó el cambio de rol." };
        }

        revalidatePath("/admin/usuarios");
        return {
            ok: true,
        };
    } catch (error) {
        console.error(error);
        return {
            ok: false,
        };
    }
};
