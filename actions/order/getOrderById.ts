"use server";

import { auth } from "@/auth.config";

interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    images: string[];
    price: number;
    slug: string;
    created_at: string;
    updated_at: string;
  }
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
        const prod= data
        console.log("product",prod )
   
        return data;


    } catch {
        return {
            ok: false,
            message: "Comuniquese con el Administrador.",
        };
    }
};
