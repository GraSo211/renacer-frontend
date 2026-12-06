"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const updateProduct = async (id:string,product:FormData, slug:string)=>{
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return {
            ok:false,
            message:"Debe ser usuario administrador"
        };
    }
    const token = session?.user.jwt;
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/products/${id}`,{
            method: "PUT",
            body: product,
            headers:{
                Authorization: `Bearer ${token}`,
            }
        });


        // Errores del backend (p. ej. 400 de validación): devolver su mensaje para mostrarlo en el formulario.
        if (!response.ok) {
            const error = await response.json().catch(() => null);
            return {
                ok: false,
                message: typeof error?.message === "string" ? (error.message as string) : undefined,
            };
        }

        const data = await response.json();

        revalidatePath("/")
        revalidatePath("/productos")
        revalidatePath("/admin/productos")
        revalidatePath(`/admin/producto/${slug}`)
        return{
            ok: true,
            data
        }

    } catch (e) {
        console.log(e);
        return {
            ok: false
        }
    }
}