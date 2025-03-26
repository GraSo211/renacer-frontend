"use client";

import Link from "next/link";
import React, {  useActionState, useEffect } from "react";

import { IoInformationCircleOutline } from "react-icons/io5";
import { authenticate } from "@/actions/auth/login";
import clsx from "clsx";



export default function LoginForm() {
    const [state, formAction, isPending] = useActionState(authenticate, undefined);

    useEffect(()=>{
        if(state === "success"){
            window.location.replace("/")
        }
    },[state])

    return (
        <form className="space-y-4" action={formAction}>
        <div>
            <label htmlFor="username" className="block mb-2 text-md font-medium text-gray-900">
                Email
            </label>
            <input
                type="email"
                name="username"
                id="username"
                className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                placeholder="email@gmail.com"
                required
            />
        </div>
        <div>
            <label htmlFor="password" className="block mb-2 text-md font-medium text-gray-900">
                Contraseña
            </label>
            <input
                type="password"
                name="password"
                id="password"
                placeholder="••••••••"
                className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
            />
        </div>
        {state === "CredentialsSignin" && (
            <span className="flex gap-1 items-center text-red-500">
                <IoInformationCircleOutline size={20} />
                <p>Credenciales Incorrectas</p>
            </span>
        )}
        <button
            type="submit"
            disabled={isPending}
            className={clsx(
                "w-full text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center transition",
                isPending ? "cursor-not-allowed bg-gray-600" : "cursor-pointer bg-blue-500 hover:bg-blue-700"
            )}
        >
            Iniciar Sesión
        </button>
        <div className="w-full text-center">
            <Link href="/auth/recover" className="text-sm font-medium text-blue-500 hover:text-blue-700 hover:underline">
                ¿Olvidaste tu contraseña?
            </Link>
        </div>
        <div className="flex items-center gap-2 w-full">
            <div className="flex-grow h-[1px] bg-gray-300"></div>
            <p className="text-gray-600">o</p>
            <div className="flex-grow h-[1px] bg-gray-300"></div>
        </div>
        <p className="text-md font-light text-gray-500 text-center">
            ¿No tienes cuenta?{' '}
            <Link href="/auth/signup" className="font-medium text-blue-500 hover:text-blue-700 hover:underline">
                Regístrate
            </Link>
        </p>
    </form>
    );
}
