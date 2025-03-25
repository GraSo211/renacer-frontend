"use server";

interface SignForm {
    username: string;
    email: string;
    password: string;
}

    export const signUp = async ({username, email,password}:SignForm)=>{
    const resRegister = await fetch(`${process.env.BACKEND_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: username, email:email,password: password }),
    });
    if (!resRegister.ok) {
        return null;
    }

    let dataRegister ;
    try {
        dataRegister = await resRegister.json();
    } catch {

        return null;
    }
 
    return dataRegister;
} 