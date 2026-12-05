"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

/**
 * Ingrediente flotante alrededor de la vela.
 * x / y: centro del elemento en % del "escenario" (caja que envuelve la vela).
 * w: ancho en % del escenario. front: se dibuja delante del vaso.
 */
interface Ingredient {
    src: string;
    width: number;
    height: number;
    x: number;
    y: number;
    w: number;
    rotate: number;
    front?: boolean;
    hideOnMobile?: boolean;
    /** Multiplicador de cuánto se aleja de la vela (1 por defecto). */
    drift?: number;
    /** Espeja la imagen horizontalmente. */
    flip?: boolean;
    /** Sombra/resplandor propio (filter CSS); por defecto una sombra oscura suave. */
    glow?: string;
}

/**
 * Vela de una slide. Las medidas de la llama son % de la imagen de la vela;
 * las del escenario, % del escenario (560×600 del video de referencia).
 */
interface Candle {
    src: string;
    width: number;
    height: number;
    /** ancho de la vela en el escenario y distancia al borde inferior */
    stageWidth: number;
    stageBottom: number;
    /** ancho de la vela dentro de la miniatura (%) */
    thumbWidth: number;
    flame: { x: number; bottom: number; width: number; height: number };
    /** mecha dibujada en CSS (para velas cuya foto no la trae) */
    wick?: { bottom: number; height: number };
    /** reflejos de vaso de vidrio y luz sobre la cera */
    glass?: boolean;
}

/** Colores de cada escena (texto, acentos y el texto gigante de fondo). */
interface SlideTheme {
    title: string;
    text: string;
    muted: string;
    accent: string;
    buttonBorder: string;
    marquee: string;
}

interface HeroSlide {
    id: string;
    title: [string, string];
    description: string;
    marquee: string;
    tagline: string;
    detail: string;
    href: string;
    /** Color de fondo base y halo central de la escena. */
    base: string;
    glow: string;
    theme: SlideTheme;
    candle: Candle;
    ingredients: Ingredient[];
}

/**
 * Assets del hero:
 *   /images/hero/vela.webp       → vela de vidrio sin llama (slides sin vela propia)
 *   /images/hero/slides_N/...    → vela e ingredientes propios de cada slide
 */
const ASSET = "/images/hero";
const SLIDE_1 = `${ASSET}/slides_1`;
const SLIDE_2 = `${ASSET}/slides_2`;
const SLIDE_3 = `${ASSET}/slides_3`;
const SLIDE_4 = `${ASSET}/slides_4`;

const glassCandle: Candle = {
    src: `${ASSET}/vela.webp`,
    width: 682,
    height: 900,
    stageWidth: 45.5,
    stageBottom: 11.7,
    thumbWidth: 62,
    flame: { x: 50.15, bottom: 80.4, width: 14, height: 28 },
    glass: true,
};

const heartCandle: Candle = {
    src: `${SLIDE_2}/vela-corazones.webp`,
    width: 1000,
    height: 889,
    stageWidth: 57.7,
    stageBottom: 15.5,
    thumbWidth: 80,
    // la foto trae la mecha (acortada y quemada); la llama apoya en su punta
    flame: { x: 50.5, bottom: 98.5, width: 10.5, height: 31 },
};

const waveCandle: Candle = {
    src: `${SLIDE_4}/vela-ondas.webp`,
    width: 797,
    height: 1000,
    stageWidth: 42,
    stageBottom: 12,
    thumbWidth: 58,
    // la foto trae la mecha; la llama apoya en su punta
    flame: { x: 49.6, bottom: 98.5, width: 14, height: 25 },
};

const defaultTheme: SlideTheme = {
    title: "#f4f0e7",
    text: "rgb(255 255 255 / .75)",
    muted: "rgb(255 255 255 / .6)",
    accent: "#d9b25c",
    buttonBorder: "rgb(255 255 255 / .45)",
    marquee: "rgb(231 238 223 / .09)",
};

const leaf = { src: `${SLIDE_1}/hoja-higuera.webp`, width: 900, height: 767 };
const cedar = { src: `${SLIDE_1}/cedro.webp`, width: 900, height: 683 };
const fig = { src: `${SLIDE_1}/higo.webp`, width: 894, height: 900 };
const chipCurl = { src: `${SLIDE_1}/viruta-curva.webp`, width: 900, height: 868 };
const chipRoll = { src: `${SLIDE_1}/viruta-rollo.webp`, width: 818, height: 900 };
const chipFlat = { src: `${SLIDE_1}/viruta-plana.webp`, width: 900, height: 899 };
const ring = { src: `${SLIDE_1}/viruta-anillo.webp`, width: 629, height: 590 };
const pepper = { src: `${SLIDE_1}/pimienta.webp`, width: 453, height: 447 };

// Composición calcada del video de referencia (slide "Wild Fig & Cedar").
const figAndCedar: Ingredient[] = [
    // detrás del vaso
    { ...leaf, x: 22, y: 34, w: 34, rotate: -8, flip: true },
    { ...cedar, x: 82, y: 47, w: 24, rotate: -22, drift: 0.5 },
    // astillas que saltan sobre la vela
    { ...chipFlat, x: 39, y: 8, w: 7, rotate: 62, hideOnMobile: true },
    { ...chipFlat, x: 55, y: 10, w: 4.5, rotate: 118, hideOnMobile: true },
    { ...chipCurl, x: 63.5, y: 16, w: 10, rotate: -18 },
    { ...chipRoll, x: 34, y: 18.5, w: 6, rotate: 30, hideOnMobile: true },
    { ...pepper, x: 47, y: 12, w: 1.8, rotate: 0, hideOnMobile: true },
    // lado izquierdo, cayendo
    { ...chipFlat, x: 19, y: 52, w: 8, rotate: 14, hideOnMobile: true },
    { ...chipRoll, x: 19, y: 58, w: 4.5, rotate: -20, hideOnMobile: true },
    { ...chipCurl, x: 22.5, y: 62.5, w: 6, rotate: 12, hideOnMobile: true },
    { ...chipRoll, x: 16, y: 66, w: 8, rotate: 26 },
    // delante del vaso
    { ...fig, x: 77, y: 26, w: 15, rotate: -14, front: true },
    { ...ring, x: 28, y: 75, w: 14, rotate: -6, front: true },
    { ...leaf, x: 75, y: 72, w: 32, rotate: -10, front: true, drift: 0.3 },
];

const crystal = (n: number, width: number, height: number) => ({ src: `${SLIDE_2}/cristal-${n}.webp`, width, height });
const petal = (n: number, width: number, height: number) => ({ src: `${SLIDE_2}/petalo-${n}.webp`, width, height });
const crystalGlow = "saturate(1.15) drop-shadow(0 0 6px rgb(255 90 160 / .7)) drop-shadow(0 0 16px rgb(255 50 130 / .5))";

// Composición de la referencia de la escena 2 (vela de corazones, cristales y pétalos).
const crimsonRuby: Ingredient[] = [
    // detrás de la vela
    { ...petal(1, 800, 734), x: 13, y: 44, w: 17, rotate: 58, hideOnMobile: true },
    { ...petal(3, 800, 549), x: 73, y: 16.5, w: 19, rotate: -18 },
    { ...petal(2, 763, 800), x: 87, y: 49, w: 13, rotate: 24, drift: 0.4, hideOnMobile: true },
    { ...crystal(2, 700, 697), x: 22.5, y: 26.5, w: 12, rotate: -18, glow: crystalGlow },
    { ...crystal(5, 608, 700), x: 33.5, y: 15.5, w: 3.8, rotate: 20, glow: crystalGlow, hideOnMobile: true },
    { ...crystal(3, 676, 700), x: 53.5, y: 13, w: 4, rotate: -30, glow: crystalGlow, hideOnMobile: true },
    { ...crystal(4, 700, 659), x: 83.5, y: 29, w: 13.5, rotate: 12, glow: crystalGlow },
    // delante de la vela
    { ...crystal(1, 700, 699), x: 22.5, y: 71, w: 17, rotate: 8, front: true, glow: crystalGlow },
    { ...crystal(3, 676, 700), x: 77.5, y: 66, w: 18, rotate: 34, front: true, drift: 0.5, glow: crystalGlow },
];

const amber = (n: number, width: number, height: number) => ({ src: `${SLIDE_3}/ambar-${n}.webp`, width, height });
const vanilla = (n: number, width: number, height: number) => ({ src: `${SLIDE_3}/vainilla-${n}.webp`, width, height });
const amberGlow = "saturate(1.1) drop-shadow(0 0 6px rgb(255 170 60 / .55)) drop-shadow(0 0 18px rgb(255 130 30 / .35))";

// Ámbar y vainilla alrededor de la vela de vidrio (calcado de la referencia de la escena 3):
// piedras chicas pegadas al vaso y el atado de vainas cruzando por delante a la izquierda.
const goldenAmber: Ingredient[] = [
    // detrás de la vela: vainas sueltas arriba y a la derecha, piedras flotando
    { ...vanilla(3, 1000, 738), x: 70, y: 15, w: 20, rotate: -4, drift: 0.6, hideOnMobile: true },
    { ...vanilla(2, 798, 1000), x: 85, y: 44, w: 14, rotate: 14, drift: 0.3, hideOnMobile: true },
    { ...amber(1, 560, 502), x: 20, y: 28, w: 11, rotate: -12, glow: amberGlow },
    { ...amber(3, 455, 560), x: 30, y: 17.5, w: 3.5, rotate: 22, glow: amberGlow, hideOnMobile: true },
    { ...amber(4, 461, 560), x: 50, y: 13.5, w: 4, rotate: -28, glow: amberGlow, hideOnMobile: true },
    { ...amber(2, 460, 560), x: 80, y: 29, w: 12, rotate: 16, glow: amberGlow },
    // delante de la vela
    { ...vanilla(1, 1000, 930), x: 27, y: 64, w: 38, rotate: 4, front: true, drift: 0.4 },
    { ...amber(5, 495, 560), x: 22, y: 74, w: 15, rotate: 8, front: true, glow: amberGlow },
    { ...amber(4, 461, 560), x: 76, y: 65, w: 16, rotate: 30, front: true, drift: 0.5, glow: amberGlow },
    { ...amber(3, 455, 560), x: 60, y: 76, w: 3.5, rotate: -16, front: true, glow: amberGlow, hideOnMobile: true },
];

const hydrangea = (n: number, width: number, height: number) => ({ src: `${SLIDE_4}/hortensia-${n}.webp`, width, height });
const sapphire = (n: number, width: number, height: number) => ({ src: `${SLIDE_4}/zafiro-${n}.webp`, width, height });
const sapphireGlow = "saturate(1.1) drop-shadow(0 0 6px rgb(130 175 255 / .65)) drop-shadow(0 0 18px rgb(70 120 255 / .45))";

// Hortensias azules y zafiros alrededor de la vela de ondas: flores grandes detrás,
// cristales chicos sobre la mecha y dos zafiros grandes al frente.
const indigoSapphire: Ingredient[] = [
    // detrás de la vela
    { ...hydrangea(4, 800, 676), x: 22, y: 27, w: 21, rotate: -12 },
    { ...hydrangea(2, 800, 536), x: 79, y: 22, w: 20, rotate: 14 },
    { ...hydrangea(1, 800, 770), x: 18, y: 56, w: 10, rotate: 28, drift: 0.5, hideOnMobile: true },
    { ...hydrangea(5, 800, 521), x: 79, y: 51, w: 9, rotate: -20, drift: 0.2, hideOnMobile: true },
    { ...sapphire(1, 618, 700), x: 37, y: 15, w: 4.5, rotate: 22, glow: sapphireGlow, hideOnMobile: true },
    { ...sapphire(2, 631, 700), x: 59, y: 11, w: 4, rotate: -28, glow: sapphireGlow, hideOnMobile: true },
    // delante de la vela
    { ...sapphire(2, 631, 700), x: 24, y: 71, w: 16, rotate: -10, front: true, glow: sapphireGlow },
    { ...sapphire(1, 618, 700), x: 77, y: 66, w: 14, rotate: 26, front: true, drift: 0.5, glow: sapphireGlow },
    { ...hydrangea(3, 767, 800), x: 70, y: 82, w: 15, rotate: 10, front: true, drift: 0.3 },
    { ...hydrangea(5, 800, 521), x: 37, y: 86, w: 11, rotate: -16, front: true, hideOnMobile: true },
];

const slides: HeroSlide[] = [
    {
        id: "ambar-vainilla",
        title: ["Ámbar Dorado", "& Vainilla Bourbon"],
        description: "Resina cálida y luminosa envuelta en vainilla cremosa. Dulce, profunda y reconfortante.",
        marquee: "Ámbar Dorado",
        tagline: "Vertidas a mano",
        detail: "Encendidas con calma. Cera vegetal y aceites botánicos puros.",
        href: "/aromas",
        base: "#1f1209",
        glow: "rgba(190, 112, 40, .48)",
        theme: {
            title: "#f8ead6",
            text: "#e3c19a",
            muted: "#cfa77e",
            accent: "#eaa84a",
            buttonBorder: "#b8865a",
            marquee: "rgb(214 140 62 / .14)",
        },
        candle: glassCandle,
        ingredients: goldenAmber,
    },
    {
        id: "carmesi-rubi",
        title: ["Latido Carmesí", "& Cuarzo Rubí"],
        description: "Pétalos de rosa sobre un fondo cálido y aterciopelado. Romántica, intensa y envolvente.",
        marquee: "Carmesí y Rubí",
        tagline: "Vertidas a mano",
        detail: "Encendidas con calma. Cera vegetal y aceites botánicos puros.",
        href: "/aromas",
        base: "#32091a",
        glow: "rgba(176, 52, 98, .62)",
        theme: {
            title: "#fbe7e0",
            text: "#e3a6a8",
            muted: "#d99a9e",
            accent: "#f2b58e",
            buttonBorder: "#c98a7a",
            marquee: "rgb(160 44 76 / .4)",
        },
        candle: heartCandle,
        ingredients: crimsonRuby,
    },
    {
        id: "higo-cedro",
        title: ["Higo Silvestre", "& Madera de Cedro"],
        description: "Notas verdes de hoja triturada sobre una base cálida de bosque húmedo. Fresca, terrosa y envolvente.",
        marquee: "Higo y Cedro",
        tagline: "Vertidas a mano",
        detail: "Encendidas con calma. Cera vegetal y aceites botánicos puros.",
        href: "/aromas",
        base: "#18261b",
        glow: "rgba(72, 104, 70, .55)",
        theme: defaultTheme,
        candle: glassCandle,
        ingredients: figAndCedar,
    },
    {
        id: "hortensia-zafiro",
        title: ["Hortensia Índigo", "& Cristal de Zafiro"],
        description: "Pétalos frescos y acuáticos sobre un fondo limpio y mineral. Serena, luminosa y profunda.",
        marquee: "Flor Índigo",
        tagline: "Vertidas a mano",
        detail: "Encendidas con calma. Cera vegetal y aceites botánicos puros.",
        href: "/aromas",
        base: "#0a1024",
        glow: "rgba(64, 100, 206, .5)",
        theme: {
            title: "#e9effd",
            text: "#a9bbe6",
            muted: "#94a7d6",
            accent: "#8fb2ff",
            buttonBorder: "#6f87c4",
            marquee: "rgb(96 136 236 / .13)",
        },
        candle: waveCandle,
        ingredients: indigoSapphire,
    },
];

// El escenario es 560×600: 1% de alto equivale a 600/560 % del ancho (cqw).
const Y_TO_CQW = 600 / 560;

/** Posiciones (en % del escenario) del centro de la vela y de la llama. */
function candleGeometry(candle: Candle) {
    const heightInStage = (candle.stageWidth * candle.height) / candle.width / Y_TO_CQW;
    const top = 100 - candle.stageBottom - heightInStage;
    const flameCenter = candle.flame.bottom + candle.flame.height / 2;
    return {
        centerY: top + heightInStage / 2,
        flameY: top + heightInStage * (1 - flameCenter / 100),
    };
}

function sceneBackground(slide: HeroSlide) {
    return `radial-gradient(ellipse 60% 70% at 50% 48%, ${slide.glow} 0%, transparent 70%), radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,.45) 100%), ${slide.base}`;
}

export default function Carrousel() {
    const [active, setActive] = useState(0);
    const slide = slides[active];
    const stageRef = useRef<HTMLDivElement>(null);
    useFlameFlicker(stageRef);
    const geometry = candleGeometry(slide.candle);
    const theme = slide.theme;
    const themeVars = {
        "--hero-title": theme.title,
        "--hero-text": theme.text,
        "--hero-muted": theme.muted,
        "--hero-accent": theme.accent,
        "--hero-button-border": theme.buttonBorder,
        "--hero-marquee": theme.marquee,
    } as CSSProperties;

    return (
        <section
            aria-roledescription="carrusel"
            aria-label="Aromas destacados"
            className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#121c14] text-white"
            style={themeVars}
        >
            {/* Fondos de cada escena: se cruzan con un fade */}
            {slides.map((s, index) => (
                <div
                    key={s.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-1000 ease-out"
                    style={{ background: sceneBackground(s), opacity: index === active ? 1 : 0 }}
                />
            ))}

            {/*
              En escritorio todo el hero vive en un lienzo que escala como el video de
              referencia (1280×720): posiciones en % y tipografías en cqw del lienzo.
              En pantallas bajas (p. ej. 1366×768 con la barra del navegador) el lienzo se
              estira a lo ancho hasta ~20:9 en vez de achicarse, y la vela escala por alto.
            */}
            <div className="relative flex flex-1 flex-col px-6 pb-12 pt-[96px] sm:px-10 tablet:grid tablet:grid-cols-2 tablet:content-center tablet:items-start tablet:gap-x-12 tablet:px-12 tablet:pt-[110px] wide:absolute wide:left-1/2 wide:top-1/2 wide:block wide:h-[min(56.25vw,100svh)] wide:w-[min(100%,220svh)] wide:-translate-x-1/2 wide:-translate-y-1/2 wide:p-0 wide:@container">
                {/* Texto gigante en movimiento (ocupa todo el ancho de la ventana) */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[14svh] -z-[5] overflow-hidden wide:left-[calc(50%-50vw)] wide:right-auto wide:top-[13.2%] wide:w-screen"
                >
                    <div
                        key={`marquee-${slide.id}`}
                        className="flex w-max animate-[hero-fade_1s_ease-out_both] whitespace-nowrap font-serif text-[clamp(7rem,24vw,11rem)] leading-[1] text-[var(--hero-marquee)] wide:origin-left wide:scale-x-[.86] wide:text-[17cqw]"
                    >
                        <div className="flex [animation:hero-marquee_40s_linear_infinite]">
                            {Array.from({ length: 4 }, (_, i) => (
                                <span key={i} className="pr-[.3em]">
                                    {slide.marquee}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Escenario: vela + ingredientes (en el video ocupa x 360–920, y 100–700) */}
                <div
                    ref={stageRef}
                    aria-hidden="true"
                    className="relative order-1 mx-auto mt-[6svh] aspect-[560/600] @container w-[min(88vw,420px)] tablet:col-span-2 tablet:mt-[2svh] tablet:w-[min(62vw,540px)] wide:absolute wide:left-1/2 wide:top-[13.9%] wide:mx-0 wide:mt-0 wide:h-[83.3%] wide:w-auto wide:-translate-x-1/2"
                >
                    {/* luz ambiente de la llama sobre la escena (sigue el parpadeo) */}
                    <div className="hero-scene-glow" style={{ top: `${geometry.flameY}%` }} />

                    {slide.ingredients.filter((i) => !i.front).map((item, index) => (
                        <IngredientImage key={`${slide.id}-b-${index}`} item={item} index={index} originY={geometry.centerY} />
                    ))}

                    <div
                        key={`candle-${slide.id}`}
                        className="absolute left-1/2 z-10 -translate-x-1/2 animate-[hero-fade_.8s_ease-out_both]"
                        style={{ bottom: `${slide.candle.stageBottom}%`, width: `${slide.candle.stageWidth}%` }}
                    >
                        <CandleWithFlame candle={slide.candle} priority />
                    </div>

                    {slide.ingredients.filter((i) => i.front).map((item, index) => (
                        <IngredientImage key={`${slide.id}-f-${index}`} item={item} index={index + 6} originY={geometry.centerY} front />
                    ))}
                </div>

                {/* Columna izquierda: aroma */}
                <div
                    key={`copy-${slide.id}`}
                    aria-live="polite"
                    className="order-2 mt-2 max-w-[400px] tablet:mt-4 animate-[hero-arrive_.7s_ease-out_both] wide:absolute wide:left-[5.1%] wide:top-[41.2%] wide:mt-0 wide:max-w-none"
                >
                    <h1 className="font-serif text-[clamp(2rem,9vw,2.6rem)] leading-[1.18] tablet:text-[clamp(2rem,4.2vw,2.6rem)] text-[var(--hero-title)] transition-colors duration-700 wide:text-[3.25cqw]">
                        <span className="block wide:whitespace-nowrap">{slide.title[0]}</span>
                        <span className="block wide:whitespace-nowrap">{slide.title[1]}</span>
                    </h1>
                    <p className="mt-5 max-w-[330px] text-[13px] leading-[1.75] text-[var(--hero-text)] sm:text-sm wide:mt-[2.3cqw] wide:max-w-[28cqw] wide:text-[max(12px,1cqw)]">
                        {slide.description}
                    </p>
                    <Link
                        href={slide.href}
                        className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--hero-button-border)] px-9 text-[13px] font-medium text-[var(--hero-title)] transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#111] wide:mt-[2.6cqw] wide:h-[3.9cqw] wide:min-h-10 wide:w-[13.9cqw] wide:min-w-[150px] wide:px-0 wide:text-[max(12px,1.02cqw)]"
                    >
                        Descubrir Aroma
                    </Link>
                </div>

                {/* Columna derecha: detalle + selector */}
                <div className="relative z-30 order-3 mt-10 w-full max-w-[420px] tablet:mt-6 tablet:justify-self-end wide:absolute wide:left-[65.6%] wide:top-[44.3%] wide:mt-0 wide:w-[29.4%] wide:max-w-none">
                    <div key={`detail-${slide.id}`} className="animate-[hero-arrive_.7s_ease-out_both]">
                        <p className="font-serif text-[clamp(1.4rem,6vw,1.7rem)] italic leading-tight text-[var(--hero-title)] wide:text-[2.05cqw]">
                            {slide.tagline}
                        </p>
                        <p className="mt-3 max-w-[300px] text-[13px] leading-[1.65] text-[var(--hero-muted)] wide:mt-[1.6cqw] wide:max-w-[21cqw] wide:text-[max(12px,1.02cqw)]">
                            {slide.detail}
                        </p>
                    </div>

                    <div role="tablist" aria-label="Elegí un aroma" className="mt-8 grid grid-cols-4 gap-3 wide:mt-[2.9cqw] wide:gap-[1cqw]">
                        {slides.map((s, index) => {
                            const selected = index === active;
                            return (
                                <button
                                    key={s.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    aria-label={`${s.title[0]} ${s.title[1]}`}
                                    onClick={() => setActive(index)}
                                    className={`relative aspect-[84/116] overflow-hidden rounded-lg border transition-all duration-300 wide:rounded-[.7cqw] ${
                                        selected
                                            ? "border-[var(--hero-accent)] shadow-[0_0_18px_color-mix(in_srgb,var(--hero-accent)_35%,transparent)]"
                                            : "border-white/20 hover:border-white/50"
                                    }`}
                                    style={{ background: sceneBackground(s) } as CSSProperties}
                                >
                                    <div
                                        className={`absolute bottom-[12%] left-1/2 -translate-x-1/2 transition-transform duration-300 ${selected ? "scale-105" : ""}`}
                                        style={{ width: `${s.candle.thumbWidth}%` }}
                                    >
                                        <CandleWithFlame candle={s.candle} sizes="80px" />
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="absolute bottom-6 right-6 z-30 hidden items-center gap-5 text-white/60 sm:flex wide:bottom-auto wide:left-[86%] wide:right-auto wide:top-[89.6%] wide:gap-[2.3cqw] [&_svg]:wide:h-[1.6cqw] [&_svg]:wide:w-[1.6cqw]">
                    <a
                        href="https://instagram.com/renacer.velasyaromas"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Seguinos en Instagram"
                        className="transition-colors hover:text-white"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5" aria-hidden="true">
                            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="17.7" cy="6.5" r=".7" fill="currentColor" stroke="none" />
                        </svg>
                    </a>
                    <a
                        href="https://www.tiktok.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="TikTok"
                        className="transition-colors hover:text-white"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                            <path d="M14 4v10.5a4.5 4.5 0 1 1-4-4.47" />
                            <path d="M14 4c.5 2.8 2.2 4.6 5 5" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}

// Centro horizontal de la vela en el escenario (en %), origen de la dispersión.
const CANDLE_X = 50;
// Cuánto se alejan los ingredientes durante la dispersión lenta (en cqw del escenario).
const SPREAD = 5;

function IngredientImage({ item, index, originY, front = false }: { item: Ingredient; index: number; originY: number; front?: boolean }) {
    // vector desde la vela hasta el ingrediente, en unidades de ancho del escenario
    const vx = item.x - CANDLE_X;
    const vy = (item.y - originY) * Y_TO_CQW;
    const length = Math.hypot(vx, vy) || 1;
    // los más lejanos se dispersan un poco más, como una explosión en cámara lenta
    const spread = SPREAD * (item.drift ?? 1) * (0.6 + Math.min(length / 45, 1) * 0.6);
    const spin = (index % 2 === 0 ? 1 : -1) * (8 + (index % 3) * 5);

    // redondeado: el último decimal de Math.hypot puede diferir entre Node y el navegador (hydration mismatch)
    const r = (n: number) => Math.round(n * 1000) / 1000;

    const vars = {
        "--from-x": `${r(-vx)}cqw`,
        "--from-y": `${r(-vy)}cqw`,
        "--dx": `${r((vx / length) * spread)}cqw`,
        "--dy": `${r((vy / length) * spread)}cqw`,
        "--spin": `${spin}deg`,
    } as CSSProperties;

    const delay = index * 60;

    return (
        <div
            className={`absolute -translate-x-1/2 -translate-y-1/2 ${front ? "z-20" : "z-0"} ${item.hideOnMobile ? "max-md:hidden" : ""}`}
            style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.w}%`, ...vars }}
        >
            {/* salen despedidos desde la vela hasta su posición */}
            <div style={{ animation: `hero-scatter-in 1.6s cubic-bezier(.16,1,.3,1) ${delay}ms both` }}>
                {/* y siguen alejándose lentamente de ella */}
                <div style={{ animation: `hero-scatter-drift 26s cubic-bezier(.25,.6,.35,1) ${delay + 1200}ms both` }}>
                    <Image
                        src={item.src}
                        alt=""
                        width={item.width}
                        height={item.height}
                        sizes="(max-width: 1023px) 30vw, 14vw"
                        className="h-auto w-full"
                        style={{
                            transform: `rotate(${item.rotate}deg)${item.flip ? " scaleX(-1)" : ""}`,
                            filter: item.glow ?? "drop-shadow(0 12px 18px rgb(0 0 0 / .35))",
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

/**
 * Parpadeo de la llama: mueve la variable CSS --f (intensidad ~0.7–1.1) en el
 * escenario; llama, halo y reflejos la leen para variar tamaño y brillo.
 */
function useFlameFlicker(ref: React.RefObject<HTMLDivElement | null>) {
    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let f = 1;
        let target = 1;
        let next = 0;
        let frame = 0;
        const tick = (t: number) => {
            if (t > next) {
                target = 0.84 + Math.random() * 0.26; // intensidad normal
                if (Math.random() < 0.05) target = 0.72; // bajón ocasional, como una corriente de aire
                next = t + 90 + Math.random() * 240;
            }
            f += (target - f) * 0.1;
            el.style.setProperty("--f", f.toFixed(3));
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [ref]);
}

/** Foto de la vela sin llama + llama en CSS, ubicada según la configuración de cada vela. */
function CandleWithFlame({ candle, sizes = "(max-width: 1023px) 50vw, 25vw", priority = false }: { candle: Candle; sizes?: string; priority?: boolean }) {
    const id = useId().replace(/:/g, "");
    const vars = {
        "--candle-aspect": `${candle.width} / ${candle.height}`,
        "--flame-x": `${candle.flame.x}%`,
        "--flame-bottom": `${candle.flame.bottom}%`,
        "--flame-w": `${candle.flame.width}%`,
        "--flame-h": `${candle.flame.height}%`,
        "--wick-bottom": `${candle.wick?.bottom ?? 0}%`,
        "--wick-h": `${candle.wick?.height ?? 0}%`,
    } as CSSProperties;

    return (
        <div className="hero-candle" style={vars}>
            <div className="hero-candle__halo" />
            <Image
                src={candle.src}
                alt=""
                width={candle.width}
                height={candle.height}
                priority={priority}
                sizes={sizes}
                // los degradados del rojo y del vidrio muestran bandas con la calidad por defecto (75)
                quality={90}
                className="hero-candle__img"
            />
            {candle.glass && (
                <>
                    <div className="hero-candle__glass" />
                    <div className="hero-candle__wax" />
                </>
            )}
            {candle.wick && <div className="hero-candle__wick" />}
            <div className="hero-candle__flame">
                <i className="hero-candle__aura" />
                <svg className="hero-candle__body" viewBox="0 0 40 120" preserveAspectRatio="none">
                    <defs>
                        <radialGradient id={`${id}-body`} cx="50%" cy="74%" r="64%" fx="50%" fy="80%">
                            <stop offset="0" stopColor="#ffffff" />
                            <stop offset=".48" stopColor="#fffbea" />
                            <stop offset=".7" stopColor="#ffe9ae" />
                            <stop offset=".88" stopColor="#ffc266" stopOpacity=".8" />
                            <stop offset="1" stopColor="#ff9a3a" stopOpacity="0" />
                        </radialGradient>
                        <radialGradient id={`${id}-core`} cx="50%" cy="70%" r="58%">
                            <stop offset="0" stopColor="#ffffff" />
                            <stop offset=".6" stopColor="#ffffff" stopOpacity=".9" />
                            <stop offset="1" stopColor="#fff8e4" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    {/* silueta de la llama: punta afinada y base redondeada */}
                    <path d="M20 0 C23 22 38 52 37 84 C36.4 106 29 120 20 120 C11 120 3.6 106 3 84 C2 52 17 22 20 0 Z" fill={`url(#${id}-body)`} />
                    <path d="M20 26 C22.5 44 32 66 31.5 88 C31 106 26 115 20 115 C14 115 9 106 8.5 88 C8 66 17.5 44 20 26 Z" fill={`url(#${id}-core)`} />
                </svg>
                <i className="hero-candle__blue" />
            </div>
        </div>
    );
}
