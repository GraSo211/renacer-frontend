"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";


export const updateOrderControlled = async (id: string, estado:boolean) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return {
            ok: false,
            message: "Debe ser administrador.",
        };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/orders/id/${id}/controlled/${estado}`,{
            method:"PUT",
            headers:{
                Authorization: `Bearer ${session.user.jwt}`
            }
        });
        const data = await res.json();
        if(data.error){
            throw "Orden no existe"
        }
        

        revalidatePath("/admin/pedidos")
        revalidatePath("/pedidos")

        return {...data,ok:true};
    } catch {
        return {
            ok: false,
            message: "Comuniquese con el Administrador.",
        };
    }
};
