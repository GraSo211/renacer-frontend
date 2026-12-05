import { PageHeading } from "@/components/ui/PageHeading";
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
        <main className="flex justify-center p-6">
            <div className="w-full max-w-lg bg-cream-100 h-fit p-6 rounded-card shadow-soft border border-cream-200">
                <PageHeading eyebrow="Mi cuenta" title="Perfil" align="center" />

                {/* Contenedor de Usuario */}
                <div className="flex items-center gap-4 bg-night-card p-4 rounded-card shadow-soft">
                    <PiUserCircle size={70} className="text-amber-500" aria-hidden="true" />

                    <div className="flex flex-col gap-2">
                        <strong className="text-lg text-ink">Datos del Usuario:</strong>
                        <span className="text-ink-soft">
                            <strong>Email:</strong> {session.user.email}
                        </span>
                        <span className="text-ink-soft">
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