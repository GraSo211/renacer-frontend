"use client";

import Link from "next/link";
import React from "react";

import clsx from "clsx";
import { SubmitHandler, useForm } from "react-hook-form";
import { signUp } from "@/actions/auth/signUp";
import { login } from "@/actions/auth/login";


interface SignForm {
    username: string;
    email: string;
    password: string;
}

export default function LoginForm() {



    const onSubmit: SubmitHandler<SignForm> = async (data) => {
        const { username, email, password } = data;
        const signForm: SignForm = {
            username: username,
            email: email,
            password: password,
        };
        const res = await signUp(signForm);

        console.log(res);
        if(!res.status){
            console.log("error en la registrada corrfegir sfasfasfsfsdfasd");
            return
        }

        

        await login(email.toLowerCase(),password).finally(()=>window.location.replace("/")) ;
        
     
    };


    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignForm>();

    return (
        <form className="space-y-4 md:space-y-3 " onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col">
                {errors.username?.type && <span className="text-red-500">*{errors.username?.message} </span>}
                {errors.email?.type && <span className="text-red-500">*{errors.email?.message}</span>}
                {errors.password?.type && <span className="text-red-500">*{errors.password?.message}</span>}
            </div>

            <div>
                <label htmlFor="username" className="block mb-2 text-md font-medium text-gray-900 ">
                    Usuario
                </label>
                <input
                    type="text"
                    id="username"
                    autoFocus
                    className={clsx("bg-gray-50 border text-md border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 ", {
                        "border-red-500": !!errors.username,
                    })}
                    placeholder="Usuario"
                    {...register("username", { required: "El nombre de usuario es obligatorio." })}
                />
            </div>

            <div>
                <label htmlFor="email" className="block mb-2 text-md font-medium text-gray-900 ">
                    Email
                </label>
                <input
                    type="text"
                    id="email"
                    className={clsx("bg-gray-50 border text-md border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 ", {
                        "border-red-500": !!errors.email,
                    })}
                    placeholder="Email@gmail.com"
                    {...register("email", { required: "El email es obligatorio.", pattern: { value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/i, message: "El email debe estar en un formato correcto." } })}
                />
            </div>

            <div>
                <label htmlFor="password" className="block mb-2 text-md font-medium text-gray-900  ">
                    Contraseña
                </label>
                <input
                    type="password"
                    id="password"
                    placeholder="••••••••"
                    className={clsx("bg-gray-50 border text-md border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 ", {
                        "border-red-500": !!errors.password,
                    })}
                    {...register("password", { required: "La contraseña es obligatoria." })}
                />
            </div>

            <button
                type="submit"
                className={clsx(
                    "w-full text-white    focus:ring-4 focus:outline-none   font-medium rounded-lg text-sm px-5 py-2.5 text-center",
                    false ? "cursor-not-allowed bg-gray-600" : "cursor-pointer bg-blue-500 hover:bg-blue-700"
                )}
            >
                Crear Usuario
            </button>

            <span className="w-full flex justify-center items-center gap-2">
                <div className="w-full h-[1px] bg-gray-300"></div>
                <p>o</p>
                <div className="w-full h-[1px] bg-gray-300"></div>
            </span>

            <span className="text-md font-light text-gray-500 flex justify-center ">
                ¿Ya tienes cuenta?{" "}
                <Link href="/auth/login" className="font-medium text-gray-600 hover:underline hover:text-gray-800 ">
                    Inicia Sesion
                </Link>
            </span>
        </form>
    );
}
