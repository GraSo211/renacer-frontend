import type { Metadata } from "next";

export const metadata: Metadata = { title: "Registrarse" };

import SignupForm from "@/components/authComponents/SignupForm";
import { GlowPanel } from "@/components/ui/GlowPanel";
import { PageHeading } from "@/components/ui/PageHeading";

export default async function Page() {
    return (
        <main className="flex flex-col">
            <GlowPanel>
                <div className="w-full max-w-lg rounded-card border border-white/10 bg-night-card/80 p-6 shadow-lift backdrop-blur-sm sm:p-8">
                    <PageHeading eyebrow="Creá tu cuenta" title="Registrarse" align="center" className="mb-6" />
                    <SignupForm />
                </div>
            </GlowPanel>
        </main>
    );
}
