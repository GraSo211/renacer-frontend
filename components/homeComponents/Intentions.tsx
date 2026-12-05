import Image from "next/image";
import Link from "next/link";
import { getHomeIntentions } from "@/actions/fragrances/getHomeIntentions";

export async function Intentions() {
    const intentions = await getHomeIntentions();
    if (intentions.length === 0) return null;

    return (
        <section className="w-full px-6 py-20">
            <div className="mx-auto max-w-5xl">
                <div className="mb-12 flex flex-col items-center gap-3 text-center">
                    <span className="text-xs font-medium uppercase tracking-[.18em] text-[#9b6b2f]">Intenciones</span>
                    <h2 className="font-serif text-4xl text-[#2b211a] sm:text-5xl">¿Qué querés atraer hoy?</h2>
                    <span className="h-px w-12 bg-[#9b6b2f]" aria-hidden="true"></span>
                    <p className="max-w-xl text-[#2b211a]/70">Cada aroma tiene un propósito. Elegí el tuyo y encendé tu intención.</p>
                </div>

                <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
                    {intentions.map((f) => (
                        <li key={f.id} className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] md:w-[calc((100%-3rem)/3)]">
                            <Link
                                href={`/productos?fragranceId=${f.id}`}
                                className="group relative block aspect-[4/5] overflow-hidden rounded-card bg-[#1a1512] shadow-[0_14px_34px_-18px_rgb(43_33_26/.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b6b2f]"
                            >
                                <Image
                                    src={f.image}
                                    alt=""
                                    fill
                                    sizes="(max-width: 768px) 50vw, 320px"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                                />
                                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4 sm:p-5">
                                    <span className="line-clamp-2 font-serif text-lg leading-snug text-[#e6c77e] sm:text-xl">
                                        {f.intention}
                                    </span>
                                    <span className="text-xs text-white/80 sm:text-sm">{f.name}</span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
