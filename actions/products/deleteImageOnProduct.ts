"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const deleteImageOnProduct = async (productId: string, url:string ,  slug: string) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return {
            ok: false,
            message: "Debe ser usuario administrador",
        };
    }
    const token = session?.user.jwt;



    try {

   


        const response = await fetch(`${process.env.BACKEND_URL}/api/products/${productId}/delete-img`, {
            method: "PUT",
            body: JSON.stringify({ "url":url}),
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"    
            },
        });

        const data = await response.json();

        revalidatePath("/productos");
        revalidatePath("/admin/productos");
        revalidatePath(`/admin/producto/${slug}`);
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
