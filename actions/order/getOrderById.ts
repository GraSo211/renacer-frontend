"use server";

import { auth } from "@/auth.config";


export const getOrderById = async (id: string) => {
    const session = await auth();
    if (!session?.user) {
        return {
            ok: false,
            message: "Debe estar autenticado.",
        };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/orders/id/${id}`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!res.ok) throw "Orden no disponible";
        const data = await res.json();
        if(data.error){
            throw "Orden no existe"
        }
        if(session.user.role === "USER"){
            if(session.user.id !== data.user.id){
                throw `${id} no es de usuario.`
            }
        }

        return {...data,ok:true};
    } catch {
        return {
            ok: false,
            message: "Comuniquese con el Administrador.",
        };
    }
};
