
"use server";

import { auth } from "@/auth.config";


export const getPaginatedProducts = async (size:number, page:number) => {

    try {

        const session = await auth();
        if (session?.user.role !== "ADMIN") return{
            ok: false,
            message:"Debe ser usuario administrador."
        }

        const response = await fetch(`http://localhost:3000/api/products/paginated?size=${size}&page=${page}`,{
        });
        const products = await response.json();

        return {
            ok: true,
            products
        };

    } catch (error) {
        console.error(error)
        return {
            ok: false
        }
    }
}