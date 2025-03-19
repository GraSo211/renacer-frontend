import { auth } from "@/auth.config";
import { redirect } from "next/navigation";
import { PiUserCircle } from "react-icons/pi";
import React from "react";
import AdressInfo from "../../components/addressComponents/AdressInfo";

export default async function Page() {
    const session = await auth();

    if (!session?.user) {
        redirect("/auth/login");
    }

    return (
        <main className="flex justify-center    p-6">
            <div className="w-full max-w-lg bg-gray-50 h-fit p-6 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold   text-center mb-6">
                    Perfil
                </h1>

                {/* Contenedor de Usuario */}
                <div className="flex items-center gap-4 bg-white p-4 rounded-lg">
                    <PiUserCircle size={70} className="text-gray-600 " />

                    <div className="flex flex-col gap-2">
                        <strong className="text-lg text-gray-800 ">
                            Datos del Usuario:
                        </strong>
                        <span className="text-gray-700 ">
                            <strong>Email:</strong> {session.user.email}
                        </span>
                        <span className="text-gray-700 ">
                            <strong>Username:</strong> {session.user.username}
                        </span>
                    </div>
                </div>

                {/* Información de Dirección */}
                <div className="mt-6">
                    <AdressInfo session={session} />
                </div>
            </div>
        </main>
    );
}