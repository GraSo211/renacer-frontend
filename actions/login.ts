"use server";

import { signIn } from "@/auth.config";

export async function authenticate(prevState: string | undefined, formData: FormData) {
    try {
        const username = formData.get("username");
        const password = formData.get("password");
        await signIn("credentials", {
            username,
            password,
            redirect: false,
        });
        return "success";
    } catch (error) {
        console.log("error: ", error);
        return "CredentialsSignin";
    }
}



export async function login(username:string, password:string){
    try{
        await signIn("credentials", {
            username,
            password,
            redirect: false,
        });
        return {ok:true}
    }catch{
        return {
            ok:false,
            message:"No se pudo iniciar sesion."
        }
    }
    
    
    
}