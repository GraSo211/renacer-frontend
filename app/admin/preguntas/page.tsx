import { redirect } from "next/navigation";

import { auth } from "@/auth.config";
import { getFaqs } from "@/actions/faqs/getFaqs";
import { PageHeading } from "@/components/ui/PageHeading";
import { FaqManager } from "@/components/adminComponents/faqComponents/FaqManager";

export const metadata = {
    title: "Preguntas frecuentes",
};

export default async function Page() {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        redirect("/auth/login");
    }
    const res = await getFaqs();

    return (
        <main className="flex max-w-4xl flex-col gap-5">
            <PageHeading
                eyebrow="Administración"
                title="Preguntas frecuentes"
                description="Agregá, editá y ordená las preguntas. Los cambios se ven al instante en la página pública."
                className="mb-0"
            />
            {res.ok ? (
                <FaqManager initialFaqs={res.faqs} />
            ) : (
                <p role="alert" className="font-semibold text-terracotta-600">
                    No se pudieron cargar las preguntas. Probá de nuevo en un rato.
                </p>
            )}
        </main>
    );
}
