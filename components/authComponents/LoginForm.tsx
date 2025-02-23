"use client";

import Link from "next/link";
import React, {  useActionState, useEffect } from "react";

import { IoInformationCircleOutline } from "react-icons/io5";
import { authenticate } from "@/actions/login";
import clsx from "clsx";
import { useRouter } from "next/navigation";


export default function LoginForm() {
    const [state, formAction, isPending] = useActionState(authenticate, undefined);
    const router =  useRouter();
    useEffect(()=>{
        if(state === "success"){
            router.replace("/")
        }
    },[state])

    return (
        <form className="space-y-4 md:space-y-3 " action={formAction}>
            <div>
                <label htmlFor="username" className="block mb-2 text-md font-medium text-gray-900 ">
                    Usuario
                </label>
                <input
                    type="text"
                    name="username"
                    id="username"
                    className="bg-gray-50 border text-md border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 "
                    placeholder="Usuario"
                    required={true}
                />
            </div>

            <div>
                <label htmlFor="password" className="block mb-2 text-md font-medium text-gray-900  ">
                    Contraseña
                </label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    placeholder="••••••••"
                    className="bg-gray-50 border text-md border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 "
                    required={true}
                />
            </div>

            {state === "CredentialsSignin"  && (
                <span className="flex gap-1 items-center">
                    <IoInformationCircleOutline className="text-red-500" size={20} />

                    <p className="text-red-500">Credenciales Incorrectas</p>
                </span>
            )}

            <button
                type="submit"
                disabled={isPending}
                className={clsx(
                    "w-full text-white    focus:ring-4 focus:outline-none   font-medium rounded-lg text-sm px-5 py-2.5 text-center",
                    isPending ? "cursor-not-allowed bg-gray-600" : "cursor-pointer bg-blue-500 hover:bg-blue-700"
                )}
            >
                Iniciar Sesión
            </button>

            <div className="w-full text-center">
                <Link href="/auth/recover" className="text-sm font-medium  text-blue-500 text-primary-600 hover:text-blue-700 hover:underline ">
                    ¿Olvidaste tu contraseña?
                </Link>
            </div>

            <span className="w-full flex justify-center items-center gap-2">
                <div className="w-full h-[1px] bg-gray-300"></div>
                <p>o</p>
                <div className="w-full h-[1px] bg-gray-300"></div>
            </span>

            <span className="text-md font-light text-gray-500 flex justify-center ">
                ¿No tienes cuenta?{" "}
                <Link href="/auth/signup" className="font-medium text-gray-600 hover:underline hover:text-gray-800 ">
                    Registrate
                </Link>
            </span>
        </form>
    );
}
