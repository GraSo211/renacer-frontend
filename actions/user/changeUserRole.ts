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

        revalidatePath("/admin/usuarios");
        console.log(response);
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
