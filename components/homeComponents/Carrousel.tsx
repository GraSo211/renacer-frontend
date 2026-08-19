"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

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
