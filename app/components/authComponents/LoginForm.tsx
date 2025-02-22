"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { IoInformationCircleOutline } from "react-icons/io5";

export default function LoginForm() {
    const [usuario, setUsuario] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");
    const [token, setToken] = useState<string>("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                body: JSON.stringify({ username: usuario, password: contrasena }),
                headers: { "Content-Type": "application/json" },
                credentials: "include",
            });

            const data = await response.json();
            if (data.status === 404 || data.status == "403" || data.status == "401") {
                console.error("Usuario no encontrado.");
            } else {
                if (data) {
                    setToken(data.jwt);
                }
            }
        } catch (error) {
            console.error("Error al enviar usuario.", error);
        }
    };

    useEffect(() => {
        if (token) {
            localStorage.setItem("token", token);
        }
    }, [token]);

    return (
        <form className="space-y-4 md:space-y-3 " onSubmit={handleSubmit}>
            <div>
                <label className="block mb-2 text-md font-medium text-gray-900 ">Usuario</label>
                <input
                    type="text"
                    name="usuario"
                    id="usuario"
                    onChange={(e) => {
                        setUsuario(e.target.value.toString());
                    }}
                    className="bg-gray-50 border text-md border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 "
                    placeholder="Usuario"
                    required={true}
                />
            </div>

            <div>
                <label className="block mb-2 text-md font-medium text-gray-900  ">Contraseña</label>
                <input
                    type="password"
                    name="contrasena"
                    id="contrasena"
                    onChange={(e) => {
                        setContrasena(e.target.value.toString());
                    }}
                    placeholder="••••••••"
                    className="bg-gray-50 border text-md border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 "
                    required={true}
                />
            </div>

            <span className="flex gap-1 items-center">
                <IoInformationCircleOutline className="text-red-500" size={20} />

                <p className="text-red-500">Credenciales Incorrectas</p>
            </span>

            <button type="submit" className="w-full text-white  bg-blue-500 hover:bg-blue-700 focus:ring-4 focus:outline-none   font-medium rounded-lg text-sm px-5 py-2.5 text-center ">
                Iniciar Sesión
            </button>

            <div className="w-full text-center">
                <Link href="/" className="text-sm font-medium  text-blue-500 text-primary-600 hover:text-blue-700 hover:underline ">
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
                <Link href="auth/signup" className="font-medium text-gray-600 hover:underline hover:text-gray-800 ">
                    Registrate
                </Link>
            </span>
        </form>
    );
}
