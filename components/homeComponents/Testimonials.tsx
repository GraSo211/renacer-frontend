import { IoStar } from "react-icons/io5";

const testimonios = [
    {
        nombre: "María G.",
        ciudad: "Buenos Aires",
        texto: "Las velas de Renacer transforman mi casa. El aroma a lavanda me acompaña cada noche y la calidad se nota desde el primer encendido.",
    },
    {
        nombre: "Julián R.",
        ciudad: "Córdoba",
        texto: "Compré una vela de molde como regalo y quedaron fascinados. El packaging y la fragancia son de otro nivel. ¡Totalmente recomendadas!",
    },
    {
        nombre: "Sofía L.",
        ciudad: "Rosario",
        texto: "La vela de vainilla duró muchísimo más de lo que esperaba y el aroma se mantiene en todo el ambiente. Ya hice mi segundo pedido.",
    },
    {
        nombre: "Carla M.",
        ciudad: "Mendoza",
        texto: "Me encanta que sean artesanales y con aromas tan cuidados. El servicio al cliente fue excelente y el envío llegó rapidísimo.",
    },
];

export function Testimonials() {
    return (
        <section className="w-full border-y border-white/5 bg-cream-100 py-16">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 flex flex-col items-center gap-3 text-center">
                    <span className="text-xs font-medium text-amber-300">Testimonios</span>
                    <h2 className="font-serif text-4xl text-white sm:text-5xl">Lo que dicen nuestros clientes</h2>
                    <span className="h-px w-12 bg-amber-400"></span>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {testimonios.map((t) => (
                        <figure key={t.nombre} className="flex flex-col gap-3 rounded-card border border-white/10 bg-white/[0.035] p-6 shadow-soft">
                            <div className="flex gap-0.5 text-amber-400" aria-label="5 de 5 estrellas">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <IoStar key={i} aria-hidden="true" />
                                ))}
                            </div>
                            <blockquote className="text-sm leading-relaxed text-ink-soft/85">&quot;{t.texto}&quot;</blockquote>
                            <figcaption className="mt-auto pt-2">
                                <p className="font-semibold text-ink">{t.nombre}</p>
                                <p className="text-xs text-ink-soft/70">{t.ciudad}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
