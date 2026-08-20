"use client";

import { Dancing_Script, Montserrat } from "next/font/google";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSideMenu } from "../../services/stores/sideMenu";
import { IoCartOutline, IoHeartOutline } from "react-icons/io5";
import { useCart } from "../../services/stores/cart";
import { useWishlist } from "../../services/stores/wishlist";
import { clsx } from "clsx";

const roboto = Dancing_Script({
    subsets: ["latin"],
    weight: ["400"],
});

const monserrat = Montserrat({
    subsets: ["latin"],
    weight: ["400"],
});

export default function Header() {
    const pathName = usePathname();
    const [scroll, setScroll] = useState<boolean>(false);
    const openSideMenu = useSideMenu((state) => state.openSideMenu);

    const totalItems = useCart((state) => state.getTotalProducts());
    const wishlistCount = useWishlist((state) => state.count());
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setLoaded(true);
    }, []);

    useEffect(() => {
        const scrolled = () => {
            setScroll(window.scrollY > 0);
        };
        window.addEventListener("scroll", scrolled);
        return () => window.removeEventListener("scroll", scrolled);
    }, []);

    const isHome = pathName === "/";
    const solid = !isHome || scroll;

    return (
        <header
            className={clsx(
                "w-full z-50 md:h-28 top-0 transition-colors duration-300",
                isHome ? "fixed" : "sticky",
                solid ? "bg-brown-800/95 shadow-soft" : "bg-gradient-to-b from-black/40 to-transparent"
            )}
        >
            <div className="w-full h-full flex flex-row items-center justify-around xl:justify-evenly">
                <article className="flex items-center justify-center w-1/3">
                    <Link
                        href={"/"}
                        aria-label="Renacer — ir a la página de inicio"
                        className="rounded-full bg-amber-500/90 w-14 h-14 2xl:w-20 2xl:h-20 grid place-content-center text-white shadow-soft transition-transform hover:scale-105"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 2xl:w-10 2xl:h-10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M9 21h6v-9a1 1 0 0 0 -1 -1h-4a1 1 0 0 0 -1 1v9z" />
                            <path d="M12 3l1.465 1.638a2 2 0 1 1 -3.015 .099l1.55 -1.737z" />
                            <path d="M12 10v3" />
                        </svg>
                    </Link>
                </article>

                <div className="w-1/3 text-center">
                    <Link
                        href={"/"}
                        className={clsx(roboto.className, "flex flex-col text-center text-2xl xl:text-5xl 2xl:text-6xl leading-none")}
                    >
                        <span className="text-white drop-shadow-[1px_1px_0_rgba(0,0,0,0.5)]">Renacer</span>
                        <span className={clsx(monserrat.className, "text-xs xl:text-base 2xl:text-lg text-amber-200 tracking-wide")}>
                            Velas y Aromas
                        </span>
                    </Link>
                </div>

                <div className="w-1/3 flex justify-end gap-3 pr-6 items-center">
                    <Link
                        href={"/favoritos"}
                        aria-label={loaded && wishlistCount > 0 ? `Favoritos, ${wishlistCount} productos` : "Mis favoritos"}
                        className="relative grid h-12 w-12 place-content-center rounded-full text-white hover:bg-white/10 transition-colors"
                    >
                        <IoHeartOutline size={30} aria-hidden="true" />
                        {loaded && wishlistCount > 0 && (
                            <span
                                aria-hidden="true"
                                className="absolute -top-0.5 -right-0.5 grid h-6 min-w-6 place-content-center rounded-full bg-terracotta-500 px-1 text-xs font-bold text-white"
                            >
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    <Link
                        href={"/cart"}
                        aria-label={loaded && totalItems > 0 ? `Carrito, ${totalItems} productos` : "Carrito de compras"}
                        className="relative grid h-12 w-12 place-content-center rounded-full text-white hover:bg-white/10 transition-colors"
                    >
                        <IoCartOutline size={32} aria-hidden="true" />
                        {loaded && totalItems > 0 && (
                            <span
                                aria-hidden="true"
                                className="absolute -top-0.5 -right-0.5 grid h-6 min-w-6 place-content-center rounded-full bg-amber-500 px-1 text-xs font-bold text-white"
                            >
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    <button
                        type="button"
                        onClick={() => openSideMenu()}
                        aria-label="Abrir menú de navegación"
                        aria-haspopup="dialog"
                        className="grid h-12 w-12 place-content-center rounded-full text-white hover:bg-white/10 transition-colors"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-8 w-8" aria-hidden="true">
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}
