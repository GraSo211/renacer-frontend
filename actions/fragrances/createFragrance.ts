"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const createFragrance = async (fragrance: FormData) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return {
            ok: false,
            message: "Debe ser usuario administrador",
        };
    }
    const token = session?.user.jwt;
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/fragrances/`, {
            method: "POST",
            body: fragrance,
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json();

        revalidatePath("/");
        revalidatePath("/aromas");
        revalidatePath("/admin/aromas");

        return {
            ok: true,
            data,
        };
    } catch (e) {
        console.log(e);
        return {
            ok: false,
        };
    }
};
