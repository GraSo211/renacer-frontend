import type { Metadata } from "next";
import { IoChevronDown } from "react-icons/io5";

import { PageHeading } from "@/components/ui/PageHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAnswer } from "@/components/faqComponents/FaqAnswer";
import { getFaqs } from "@/actions/faqs/getFaqs";
import { groupBySection, plainAnswer } from "@/lib/faq";
import { CONTACT_EMAIL, SHARE_IMAGES, breadcrumbJsonLd } from "@/lib/seo";

const title = "Preguntas frecuentes";
const description =
    "Resolvé tus dudas sobre las velas Renacer: cera de soja, cuidados, envíos a todo el país, medios de pago y velas personalizadas.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/preguntas-frecuentes" },
    openGraph: { title, description, url: "/preguntas-frecuentes", images: SHARE_IMAGES },
    twitter: { card: "summary_large_image", title, description, images: SHARE_IMAGES },
};

const WHATSAPP_URL = `https://wa.me/5493512237436?text=${encodeURIComponent("¡Hola Renacer! Tengo una consulta.")}`;

// El panel de admin refresca la página al guardar; esto es solo un respaldo.
export const revalidate = 3600;

export default async function Page() {
    // Si el backend no responde, se muestra el aviso con los botones de contacto.
    const { faqs } = await getFaqs();
    const secciones = groupBySection(faqs);

    const faqJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: plainAnswer(f.answer) },
        })),
    };

    return (
        <main className="flex flex-1 flex-col items-center bg-cream-50 px-4 pb-16 text-ink">
            <JsonLd
                data={[
                    ...(faqs.length > 0 ? [faqJsonLd] : []),
                    breadcrumbJsonLd([
                        { name: "Inicio", path: "/" },
                        { name: title, path: "/preguntas-frecuentes" },
                    ]),
                ]}
            />

            <div className="mt-8 w-full max-w-3xl">
                <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: title }]} />
                <PageHeading
                    eyebrow="Ayuda"
                    title={title}
                    description="Todo lo que necesitás saber sobre nuestras velas, tus compras y los envíos."
                />

                {secciones.length === 0 ? (
                    <p className="text-ink-soft">Estamos preparando las preguntas frecuentes. Mientras tanto, escribinos.</p>
                ) : (
                    <div className="flex flex-col gap-10">
                        {secciones.map((seccion, i) => (
                            <section key={seccion.title} aria-labelledby={`faq-seccion-${i}`}>
                                <h2 id={`faq-seccion-${i}`} className="mb-4 font-serif text-2xl text-ink">
                                    {seccion.title}
                                </h2>
                                <div className="flex flex-col gap-3">
                                    {seccion.faqs.map((f) => (
                                        <details
                                            key={f.id}
                                            className="group rounded-card border border-cream-200 bg-cream-100 shadow-soft"
                                        >
                                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-medium text-ink transition-colors hover:text-amber-300 [&::-webkit-details-marker]:hidden">
                                                {f.question}
                                                <IoChevronDown
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="shrink-0 text-amber-400 transition-transform group-open:rotate-180"
                                                />
                                            </summary>
                                            <p className="px-4 pb-4 text-pretty leading-relaxed text-ink-soft">
                                                <FaqAnswer answer={f.answer} />
                                            </p>
                                        </details>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                )}

                <div className="mt-12 rounded-card border border-cream-200 bg-cream-100 p-6 text-center shadow-soft">
                    <h2 className="font-serif text-2xl text-ink">¿No encontraste tu respuesta?</h2>
                    <p className="mt-2 text-ink-soft">Escribinos y te respondemos a la brevedad.</p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#e9b44c] px-7 font-medium text-[#1a1512] transition-colors hover:bg-[#f1c76a]"
                        >
                            WhatsApp
                        </a>
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="inline-flex min-h-11 items-center justify-center rounded-full border border-amber-400 px-7 font-medium text-ink transition-colors hover:bg-amber-400/10"
                        >
                            {CONTACT_EMAIL}
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}
