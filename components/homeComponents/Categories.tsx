import Image from "next/image";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { getCategoryShowcase } from "@/actions/products/getCategoryShowcase";
import { getFragrances } from "@/actions/fragrances/getFragrances";
import type { Fragrance } from "@/types/product";
import { SectionHeading } from "./SectionHeading";

interface Card {
    href: string;
    title: string;
    description: string;
    meta: string;
    image: string | null;
}

/** "Explorá la tienda": acceso directo a cada categoría (y a los aromas) desde la portada. */
export async function Categories() {
    const [categories, fragrancesRes] = await Promise.all([getCategoryShowcase(), getFragrances()]);
    if (categories.length === 0) return null;

    const fragrances: Fragrance[] = fragrancesRes.ok && Array.isArray(fragrancesRes.fragrances) ? fragrancesRes.fragrances : [];

    const cards: Card[] = categories.map((c) => ({
        href: `/productos/${c.slug}`,
        title: c.title,
        description: c.description,
        meta: `${c.count} producto${c.count !== 1 ? "s" : ""}`,
        image: c.image,
    }));

    if (fragrances.length > 0) {
        cards.push({
            href: "/aromas",
            title: "Por aroma",
            description: "Elegí tu vela según la fragancia que más te guste.",
            meta: `${fragrances.length} aroma${fragrances.length !== 1 ? "s" : ""}`,
            image: fragrances.find((f) => !!f.image)?.image ?? null,
        });
    }

    return (
        <section className="w-full px-4 pt-4 pb-16 sm:pb-20">
            <div className="mx-auto max-w-6xl">
                <SectionHeading tone="light" eyebrow="Tienda" title="Explorá por categoría" description="Encontrá tu vela ideal: por estilo o por aroma." />

                <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                    {cards.map((card) => (
                        <li key={card.href}>
                            <Link
                                href={card.href}
                                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-card bg-[#2b211a] shadow-[0_14px_34px_-18px_rgb(43_33_26/.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b6b2f] lg:aspect-[4/5]"
                            >
                                {card.image ? (
                                    <Image
                                        src={card.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                ) : (
                                    <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#9b6b2f_0%,#2b211a_70%)]" />
                                )}
                                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                                <span className="relative flex flex-col gap-1.5 p-5 sm:p-6">
                                    <span className="text-xs font-medium uppercase tracking-[.18em] text-[#e6c77e]">{card.meta}</span>
                                    <span className="font-serif text-2xl text-white sm:text-3xl">{card.title}</span>
                                    <span className="text-sm text-white/80">{card.description}</span>
                                    <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#e6c77e]">
                                        Ver colección
                                        <IoArrowForward aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
