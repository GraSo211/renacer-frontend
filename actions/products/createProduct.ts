"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const createProduct = async (product: FormData) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return {
            ok: false,
            message: "Debe ser usuario administrador",
        };
    }
    const token = session?.user.jwt;
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/products/`, {
            method: "POST",
            body: product,
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json();

        revalidatePath("/");
        revalidatePath("/productos");
        revalidatePath("/admin/productos");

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
