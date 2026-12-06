import type { Metadata } from "next";

export const metadata: Metadata = { title: "Ingresar" };

import { auth } from "@/auth.config";
import LoginForm from "@/components/authComponents/LoginForm";
import { GlowPanel } from "@/components/ui/GlowPanel";
import { PageHeading } from "@/components/ui/PageHeading";
import { redirect } from "next/navigation";

export default async function Page() {
    const session = await auth();
    if (session?.user) {
        redirect("/");
    }

    return (
        <main className="flex flex-col">
            <GlowPanel>
                <div className="w-full max-w-md rounded-card border border-white/10 bg-night-card/80 p-6 shadow-lift backdrop-blur-sm sm:p-8">
                    <PageHeading eyebrow="Bienvenido de nuevo" title="Ingresar" align="center" className="mb-6" />
                    <LoginForm />
                </div>
            </GlowPanel>
        </main>
    );
}
