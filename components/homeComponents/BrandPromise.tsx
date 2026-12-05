import { IoHandLeftOutline, IoLeafOutline, IoPaperPlaneOutline } from "react-icons/io5";
import type { IconType } from "react-icons";

const promesas: { Icono: IconType; titulo: string; texto: string }[] = [
    {
        Icono: IoLeafOutline,
        titulo: "Cera de soja",
        texto: "Combustión limpia y lenta, para que tu vela te acompañe más tiempo.",
    },
    {
        Icono: IoHandLeftOutline,
        titulo: "Hechas a mano",
        texto: "En Córdoba, una por una, con tiempo y cariño.",
    },
    {
        Icono: IoPaperPlaneOutline,
        titulo: "Envíos a todo el país",
        texto: "Desde Córdoba hasta tu casa, estés donde estés.",
    },
];

/**
 * Transición "amanecer": del borde oscuro del hero al crema de las secciones cálidas.
 */
export function BrandPromise() {
    return (
        <section className="w-full bg-[#f6efe4] text-[#2b211a]">
            {/* El degradé queda detrás del título; los ítems van siempre sobre crema para leerse bien */}
            <div className="bg-[linear-gradient(180deg,#0a0908_0%,#2a1c10_30%,#7a5c3c_62%,#d9c6aa_86%,#f6efe4_100%)] px-6 pb-20 pt-28 text-center sm:pb-24 sm:pt-36">
                <h2 className="font-script text-5xl leading-tight text-[#f6efe4] [text-shadow:0_2px_18px_rgb(0_0_0/.35)] sm:text-6xl">
                    Hechas con luz e intención
                </h2>
            </div>

            <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-6 pb-20 text-center sm:grid-cols-3 sm:gap-8">
                {promesas.map(({ Icono, titulo, texto }) => (
                    <li key={titulo} className="flex flex-col items-center gap-3">
                        <span className="grid h-14 w-14 place-content-center rounded-full border border-[#9b6b2f]/40 bg-[#fffaf2]/70 text-[#9b6b2f]">
                            <Icono size={24} aria-hidden="true" />
                        </span>
                        <h3 className="font-serif text-xl text-[#2b211a]">{titulo}</h3>
                        <p className="max-w-[260px] text-sm leading-relaxed text-[#2b211a]/75">{texto}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}
