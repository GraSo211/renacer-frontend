"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
    { src: "/images/banner.jpg", alt: "Velas artesanales de Renacer en un ambiente cálido" },
    { src: "/images/banner1.jpg", alt: "Colección de velas perfumadas de Renacer" },
    { src: "/images/banner3.jpg", alt: "Velas y aromas que iluminan el hogar" },
    { src: "/images/banner4.jpg", alt: "Fragancias inspiradoras de Renacer" },
    { src: "/images/banner5.jpg", alt: "Velas decorativas de Renacer" },
];

const AUTOPLAY_DELAY = 5000;

export default function Carrousel() {
    const [active, setActive] = useState(0);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const goTo = useCallback((index: number) => {
        setActive((index + slides.length) % slides.length);
    }, []);

    const next = useCallback(() => {
        setActive((prev) => (prev + 1) % slides.length);
    }, []);

    // Autoplay
    useEffect(() => {
        timerRef.current = setInterval(next, AUTOPLAY_DELAY);
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [next]);

    // Reiniciar el autoplay al interactuar con los indicadores
    const handleIndicator = (index: number) => {
        goTo(index);
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = setInterval(next, AUTOPLAY_DELAY);
        }
    };

    return (
        <div className="relative w-full h-full overflow-hidden">
            {slides.map((slide, index) => (
                <div
                    key={slide.src}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        index === active ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden={index !== active}
                >
                    <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="100vw"
                        priority={index === 0}
                        className="object-cover"
                    />
                </div>
            ))}

            {/* Overlay degradado */}
            <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-brown-900/70 via-brown-900/20 to-black/30"></div>

            {/* Contenido del hero */}
            <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center px-6 text-center text-white">
                <span className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-amber-200">Velas y aromas artesanales</span>
                <h1 className="max-w-3xl text-4xl font-bold leading-tight drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] sm:text-5xl 2xl:text-6xl">
                    Ilumina tus momentos con calidez
                </h1>
                <p className="mt-4 max-w-xl text-base text-white/90 drop-shadow-[1px_1px_0_rgba(0,0,0,0.5)] sm:text-lg">
                    Velas hechas a mano con aromas que inspiran y reconfortan cada rincón de tu hogar.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/productos"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-500 px-8 py-3 font-semibold text-white shadow-soft transition-colors hover:bg-amber-600 focus-visible:outline-3 focus-visible:outline-amber-300"
                    >
                        Explorar productos
                    </Link>
                    <Link
                        href="/aromas"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-white/70 bg-white/10 px-8 py-3 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-3 focus-visible:outline-amber-300"
                    >
                        Descubrir aromas
                    </Link>
                </div>
            </div>

            {/* Indicadores accesibles */}
            <div
                className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2"
                role="tablist"
                aria-label="Seleccionar imagen del banner"
            >
                {slides.map((slide, index) => (
                    <button
                        key={slide.src}
                        type="button"
                        onClick={() => handleIndicator(index)}
                        aria-label={`Mostrar banner ${index + 1} de ${slides.length}`}
                        aria-selected={index === active}
                        role="tab"
                        className={`h-3 w-3 rounded-full transition-all duration-300 ${
                            index === active ? "scale-125 bg-amber-400" : "bg-white/60 hover:bg-white/90"
                        }`}
                    />
                ))}
            </div>

            {/* Etiqueta de posición para lectores de pantalla */}
            <span className="sr-only" aria-live="polite">
                Banner {active + 1} de {slides.length}
            </span>
        </div>
    );
}
