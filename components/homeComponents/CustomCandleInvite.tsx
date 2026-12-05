const WHATSAPP_URL = `https://wa.me/5493512237436?text=${encodeURIComponent(
    "¡Hola Renacer! ✨ Quiero armar una vela personalizada."
)}`;

/**
 * Invitación a personalizar una vela. Hasta que exista el armador en la web,
 * el botón abre WhatsApp con un mensaje ya escrito.
 */
export function CustomCandleInvite() {
    return (
        <section className="w-full bg-[#1a1512] px-6 py-20 text-[#f6efe4]">
            <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.2fr_1fr]">
                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                    <span className="text-xs font-medium uppercase tracking-[.18em] text-[#e6c77e]">Personalizá</span>
                    <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Regalá luz con tus palabras</h2>
                    <span className="mt-5 h-px w-12 bg-[#c9a24a]" aria-hidden="true"></span>
                    <p className="mt-5 max-w-md leading-relaxed text-[#f6efe4]/75">
                        Elegí el envase, el tamaño, el aroma y el color, y sumá una frase o un nombre a la etiqueta. Una vela
                        única, para vos o para alguien especial.
                    </p>
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#e9b44c] px-9 font-medium text-[#1a1512] transition-colors hover:bg-[#f1c76a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9b44c]"
                    >
                        Armá tu vela
                    </a>
                </div>

                {/* Etiqueta de muestra, como las de las velas Renacer */}
                <div aria-hidden="true" className="mx-auto w-full max-w-[300px]">
                    <div className="rounded-md border border-[#c9a24a]/70 bg-[#111] p-2 shadow-[0_20px_50px_-20px_rgb(233_180_76/.35)]">
                        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-sm border border-[#c9a24a]/40 px-6 text-center">
                            <span className="font-serif text-[11px] uppercase tracking-[.3em] text-[#d9b25c]/80">Renacer</span>
                            <span className="font-script text-5xl leading-none text-[#e6c77e]">Para Sofi</span>
                            <span className="text-xs text-[#d9b25c]/90">que nunca te falte la luz</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
