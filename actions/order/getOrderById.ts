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
        const res = await fetch(`http://localhost:3000/api/orders/id/${id}`);
        const data = await res.json();
        console.log("product",data.orderItems)
   
        return data;


    } catch {
        return {
            ok: false,
            message: "Comuniquese con el Administrador.",
        };
    }
};
