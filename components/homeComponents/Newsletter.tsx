"use client";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Field } from "@/components/ui/Field";
import { IoMailOutline } from "react-icons/io5";
import { subscribeToNewsletter } from "@/actions/newsletter/subscribeToNewsletter";

export function Newsletter() {
    const [email, setEmail] = useState("");
    const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
    const [isPending, startTransition] = useTransition();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        startTransition(async () => {
            const res = await subscribeToNewsletter(email.trim());
            setResult(res);
        });
    };

    return (
        <section className="w-full bg-[#efe2cf] py-20">
            <div className="mx-auto max-w-3xl px-4 text-center">
                <span className="mb-4 inline-grid h-16 w-16 place-content-center rounded-full border border-[#9b6b2f]/30 bg-[#fffaf2]/70 text-[#9b6b2f]">
                    <IoMailOutline size={30} aria-hidden="true" />
                </span>
                <h2 className="font-serif text-4xl text-[#2b211a] sm:text-5xl">Recibí novedades y promociones</h2>
                <p className="mx-auto mt-3 max-w-xl text-[#2b211a]/70">
                    Suscribite a nuestro newsletter y enterate primero de lanzamientos, aromas nuevos y ofertas exclusivas.
                </p>

                {result?.ok ? (
                    <div className="mx-auto mt-8 max-w-md rounded-card border border-[#9b6b2f]/30 bg-[#fffaf2] p-6" role="status" aria-live="polite">
                        <p className="text-lg font-semibold text-[#9b6b2f]">{result.message}</p>
                        <p className="mt-1 text-sm text-[#2b211a]/70">Pronto vas a recibir nuestras novedades en {email}.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                        <Field htmlFor="newsletter-email" className="flex-1">
                            <span className="sr-only">
                                <label htmlFor="newsletter-email">Tu correo electrónico</label>
                            </span>
                            <Input
                                id="newsletter-email"
                                type="email"
                                required
                                placeholder="tucorreo@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="border-[#2b211a]/20 bg-white text-[#2b211a] placeholder:text-[#2b211a]/45"
                            />
                        </Field>
                        <Button type="submit" className="shrink-0" loading={isPending} disabled={isPending}>
                            {isPending ? "Suscribiendo..." : "Suscribirme"}
                        </Button>
                    </form>
                )}

                {result && !result.ok && (
                    <p className="mx-auto mt-4 max-w-md text-sm text-[#a64a2b]" role="alert">
                        {result.message}
                    </p>
                )}
            </div>
        </section>
    );
}
