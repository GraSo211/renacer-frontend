import type { Metadata } from "next";

export const metadata: Metadata = { title: "Recuperar contraseña" };

import Link from "next/link";
import { GlowPanel } from "@/components/ui/GlowPanel";
import { PageHeading } from "@/components/ui/PageHeading";

export default function Page() {
    return (
        <main className="flex flex-col">
            <GlowPanel>
                <div className="flex w-full max-w-md flex-col items-center rounded-card border border-white/10 bg-night-card/80 p-6 text-center shadow-lift backdrop-blur-sm sm:p-8">
                    <PageHeading
                        eyebrow="Recuperar contraseña"
                        title="Próximamente"
                        description="Mientras tanto, escribinos a renacervelasyaromas@gmail.com y te ayudamos a recuperar tu cuenta."
                        align="center"
                        className="mb-6"
                    />
                    <Link href="/auth/login" className="text-sm font-medium text-amber-300 hover:text-amber-200 hover:underline">
                        Volver a ingresar
                    </Link>
                </div>
            </GlowPanel>
        </main>
    );
}
