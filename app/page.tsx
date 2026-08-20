import styles from "./style.module.css";
import Link from "next/link";
import Image from "next/image";
import Cartel from "../components/homeComponents/Cartel";
import Carrousel from "../components/homeComponents/Carrousel";
import { FeaturedProducts } from "../components/homeComponents/FeaturedProducts";
import { NewArrivals } from "../components/homeComponents/NewArrivals";
import { PromoBanner } from "../components/homeComponents/PromoBanner";
import { Testimonials } from "../components/homeComponents/Testimonials";
import { Newsletter } from "../components/homeComponents/Newsletter";

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Home | Renacer - Tienda de Velas y Aromas",
};

export const revalidate = 3600;

const iconProps = {
    className: "w-8 h-8",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.2,
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
};

const categories = [
    {
        href: "/productos/envase",
        image: "/images/velaC.webp",
        title: "Velas en envase",
        alt: "Velas artesanales en envase de vidrio",
    },
    {
        href: "/productos/molde",
        image: "/images/velaM.webp",
        title: "Velas de molde",
        alt: "Velas artesanales de molde",
    },
    {
        href: "",
        image: "/images/esencias.webp",
        title: "Esencias",
        subtitle: "Próximamente...",
        alt: "Esencias y aromas disponibles próximamente",
    },
];

export default function Home() {
    return (
        <main className="w-full">
            {/* Hero — banner a pantalla completa */}
            <div className="relative h-[85vh] min-h-[560px] w-full overflow-hidden">
                <Carrousel />
            </div>

            {/* Mensajes de valor */}
            <section className="w-full flex justify-center items-center py-16 px-4 sm:py-20">
                <div className="grid w-full max-w-6xl grid-cols-1 gap-10 sm:gap-12 xl:grid-cols-3">
                    <Cartel titulo="Velas Artesanales" texto="Nuestras velas artesanales creadas con cuidado y dedicación para brindarte una experiencia única de aromas y luz.">
                        <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}>
                            <path d="M9 21h6v-9a1 1 0 0 0 -1 -1h-4a1 1 0 0 0 -1 1v9z" />
                            <path d="M12 3l1.465 1.638a2 2 0 1 1 -3.015 .099l1.55 -1.737z" />
                        </svg>
                    </Cartel>

                    <Cartel titulo="Aromas Inspiradores" texto="Nuestras velas están diseñadas para elevar el ambiente de tu hogar con fragancias que inspiran y reconfortan.">
                        <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}>
                            <path d="M10 6v3" />
                            <path d="M14 6v3" />
                            <path d="M5 9m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z" />
                            <path d="M12 15m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                            <path d="M9 3h6v3h-6z" />
                        </svg>
                    </Cartel>

                    <Cartel titulo="Calidad Premium" texto="Celebra momentos especiales con nuestras velas premium diseñadas para crear atmósferas encantadoras.">
                        <svg xmlns="http://www.w3.org/2000/svg" {...iconProps}>
                            <path d="M6 5h12l3 5l-8.5 9.5a.7 .7 0 0 1 -1 0l-8.5 -9.5l3 -5" />
                            <path d="M10 12l-2 -2.2l.6 -1" />
                        </svg>
                    </Cartel>
                </div>
            </section>

            {/* Destacados */}
            <FeaturedProducts />

            {/* Cita parallax */}
            <div className={`${styles.background} flex items-center justify-center bg-no-repeat bg-fixed bg-cover w-full bg-center min-h-[24rem]`}>
                <div className="mx-auto max-w-4xl px-6 text-center">
                    <span className="mb-4 inline-block h-px w-12 bg-amber-400"></span>
                    <h2 className="text-white [text-shadow:_2px_2px_0_rgba(0,0,0,0.6)] text-xl xl:text-2xl 2xl:text-3xl font-medium leading-relaxed">
                        Enciende la esencia espiritual con fragancias que iluminan el corazón
                    </h2>
                    <span className="mt-4 inline-block h-px w-12 bg-amber-400"></span>
                </div>
            </div>

            {/* Categorías */}
            <section className="w-full flex justify-center px-4 py-20">
                <div className="w-full max-w-6xl flex flex-col gap-12 items-center">
                    <div className="flex flex-col justify-center items-center gap-3 text-center">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">Explorá nuestra colección</span>
                        <h1 className="text-3xl 2xl:text-4xl font-bold text-brown-800">Categorías</h1>
                        <span className="h-[3px] w-14 rounded-full bg-amber-400"></span>
                    </div>

                    <div className="grid w-full place-items-center grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-3">
                        {categories.map((cat) => (
                            <div key={cat.title} className="flex flex-col items-center gap-4">
                                {cat.href ? (
                                    <Link
                                        href={cat.href}
                                        aria-label={cat.title}
                                        className="group relative block w-56 aspect-square overflow-hidden rounded-[1.75rem] shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-3 focus-visible:outline-amber-400 sm:w-64 xl:w-72"
                                    >
                                        <Image
                                            src={cat.image}
                                            alt={cat.alt}
                                            fill
                                            sizes="(max-width: 640px) 14rem, (max-width: 1280px) 16rem, 18rem"
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <span className="absolute inset-0 grid place-content-center bg-brown-900/40 text-center text-2xl font-bold text-white opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                                            {cat.title}
                                        </span>
                                    </Link>
                                ) : (
                                    <div className="relative block w-56 aspect-square overflow-hidden rounded-[1.75rem] shadow-soft sm:w-64 xl:w-72">
                                        <Image
                                            src={cat.image}
                                            alt={cat.alt}
                                            fill
                                            sizes="(max-width: 640px) 14rem, (max-width: 1280px) 16rem, 18rem"
                                            className="object-cover"
                                        />
                                        <span className="absolute inset-0 grid place-content-center bg-brown-900/40 text-center text-white">
                                            <span className="text-2xl font-bold">{cat.title}</span>
                                            <span className="text-sm">{cat.subtitle}</span>
                                        </span>
                                    </div>
                                )}
                                <h3 className="text-center font-semibold text-ink">{cat.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Banner promocional */}
            <PromoBanner />

            {/* Novedades */}
            <NewArrivals />

            {/* Testimonios */}
            <Testimonials />

            {/* Newsletter */}
            <Newsletter />
        </main>
    );
}
