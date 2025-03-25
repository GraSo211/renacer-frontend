
"use server";

import { auth } from "@/auth.config";


export const getPaginatedUsers = async (size:number, page:number) => {

    try {

        const session = await auth();
        if (session?.user.role !== "ADMIN") return{
            ok: false,
            message:"Debe ser usuario administrador."
        }

        const response = await fetch(`${process.env.BACKEND_URL}/api/users/paginated?size=${size}&page=${page}`,{
            headers:{
                Authorization: "Bearer " + session.user.jwt
            }
        });
        const users = await response.json();

        return {
            ok: true,
            users
        };

    } catch (error) {
        console.error(error)
        return {
            ok: false
        }
    }
}