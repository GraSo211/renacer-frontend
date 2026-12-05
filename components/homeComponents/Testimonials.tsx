/**
 * Solo mensajes reales de clientas. Firma: primer nombre y ciudad; si no se
 * conoce el nombre, el origen ("Desde Córdoba"). No inventar testimonios.
 */
const testimonios = [
    { texto: "¡Amé mi vela! Fragancia espectacular que da calidez a mi lugar de relajación.", firma: "Desde Córdoba" },
    { texto: "Las fragancias de estas velitas son un mimo 🌠", firma: "Desde Córdoba" },
    { texto: "Lloré, no sé por qué lloré, pero gracias.", firma: "Desde Instagram" },
];

export function Testimonials() {
    if (testimonios.length === 0) return null;

    return (
        <section className="w-full px-6 py-20">
            <div className="mx-auto max-w-5xl">
                <div className="mb-12 flex flex-col items-center gap-3 text-center">
                    <span className="text-xs font-medium uppercase tracking-[.18em] text-[#9b6b2f]">Ustedes</span>
                    <h2 className="font-serif text-4xl text-[#2b211a] sm:text-5xl">Lo que nos cuentan</h2>
                    <span className="h-px w-12 bg-[#9b6b2f]" aria-hidden="true"></span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {testimonios.map((t) => (
                        <figure
                            key={t.texto}
                            className="flex flex-col gap-4 rounded-card border border-[#2b211a]/10 bg-[#fffaf2] p-7 shadow-[0_12px_30px_-18px_rgb(43_33_26/.35)]"
                        >
                            <span aria-hidden="true" className="font-serif text-5xl leading-none text-[#9b6b2f]/40">
                                “
                            </span>
                            <blockquote className="-mt-4 font-serif text-lg leading-relaxed text-[#2b211a]">{t.texto}</blockquote>
                            <figcaption className="mt-auto text-sm text-[#2b211a]/75">— {t.firma}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
