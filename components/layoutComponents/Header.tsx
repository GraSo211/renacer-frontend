"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSideMenu } from "../../services/stores/sideMenu";
import { IoCartOutline, IoHeartOutline, IoPersonOutline, IoSearchOutline } from "react-icons/io5";
import { useSession } from "next-auth/react";
import { useCart } from "../../services/stores/cart";
import { useWishlist } from "../../services/stores/wishlist";
import { clsx } from "clsx";

const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/productos", label: "Tienda" },
];

export default function Header() {
    const pathName = usePathname();
    const [scroll, setScroll] = useState(false);
    const openSideMenu = useSideMenu((state) => state.openSideMenu);
    const totalItems = useCart((state) => state.getTotalProducts());
    const wishlistCount = useWishlist((state) => state.count());
    const [loaded, setLoaded] = useState(false);
    const isHome = pathName === "/";
    const { data: session, status } = useSession();
    const isAuthenticated = !!session?.user;
    // Historial de pedidos propio, para cualquier usuario logueado (admin incluido).
    const links = isAuthenticated ? [...navLinks, { href: "/pedidos", label: "Mis pedidos" }] : navLinks;

    useEffect(() => setLoaded(true), []);

    useEffect(() => {
        const scrolled = () => setScroll(window.scrollY > 24);
        scrolled();
        window.addEventListener("scroll", scrolled, { passive: true });
        return () => window.removeEventListener("scroll", scrolled);
    }, []);

    return (
        <header
            className={clsx(
                "z-50 w-full transition-all duration-500",
                isHome ? "fixed top-0" : "sticky top-0",
                !isHome || scroll
                    ? "border-b border-white/5 bg-[#090c0a]/90 shadow-soft backdrop-blur-xl"
                    : "bg-transparent"
            )}
        >
            {/* mismo contenedor en todas las páginas (alineado con el lienzo del hero) para que el contenido no se reacomode al navegar */}
            <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-[88px] wide:w-[min(100%,220svh)] wide:max-w-none wide:px-[calc(min(100vw,220svh)*0.051)]">
                <Link
                    href="/"
                    aria-label="Renacer — ir al inicio"
                    className="font-serif text-[30px] leading-none text-white transition-colors hover:text-amber-200 sm:text-[34px]"
                >
                    Renacer
                </Link>

                <nav aria-label="Navegación principal" className="ml-auto mr-6 hidden items-center gap-7 lg:flex">
                    {links.map((link) => {
                        const active = link.href === "/" ? pathName === "/" : pathName.startsWith(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={active ? "page" : undefined}
                                className={clsx(
                                    "text-sm transition-colors hover:text-white",
                                    active ? "text-white underline decoration-amber-400 underline-offset-8" : "text-white/70"
                                )}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                    <a href="mailto:renacervelasyaromas@gmail.com" className="text-sm text-white/70 transition-colors hover:text-white">Contacto</a>
                </nav>

                <div className="flex items-center gap-1 sm:gap-2">
                    <Link
                        href="/buscar"
                        aria-label="Buscar productos"
                        className="grid h-11 w-11 place-content-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <IoSearchOutline size={23} aria-hidden="true" />
                    </Link>
                    <Link
                        href="/favoritos"
                        aria-label={loaded && wishlistCount > 0 ? `Favoritos, ${wishlistCount} productos` : "Mis favoritos"}
                        className="relative grid h-11 w-11 place-content-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <IoHeartOutline size={23} aria-hidden="true" />
                        {loaded && wishlistCount > 0 && (
                            <span aria-hidden="true" className="absolute right-0 top-0 grid h-5 min-w-5 place-content-center rounded-full bg-amber-400 px-1 text-[10px] font-semibold text-[#111]">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>
                    <Link
                        href="/cart"
                        aria-label={loaded && totalItems > 0 ? `Carrito, ${totalItems} productos` : "Carrito de compras"}
                        className="relative grid h-11 w-11 place-content-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <IoCartOutline size={25} aria-hidden="true" />
                        {loaded && totalItems > 0 && (
                            <span aria-hidden="true" className="absolute right-0 top-0 grid h-5 min-w-5 place-content-center rounded-full bg-amber-400 px-1 text-[10px] font-semibold text-[#111]">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                    {/* Cuenta (solo desktop: en mobile se accede desde el menú lateral) */}
                    {status !== "loading" &&
                        (isAuthenticated ? (
                            <button
                                type="button"
                                onClick={() => openSideMenu()}
                                aria-label="Mi cuenta"
                                aria-haspopup="dialog"
                                className="hidden h-11 w-11 place-content-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white lg:grid"
                            >
                                <IoPersonOutline size={23} aria-hidden="true" />
                            </button>
                        ) : (
                            <Link
                                href="/auth/login"
                                aria-label="Iniciar sesión"
                                className="hidden h-11 w-11 place-content-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white lg:grid"
                            >
                                <IoPersonOutline size={23} aria-hidden="true" />
                            </Link>
                        ))}
                    <button
                        type="button"
                        onClick={() => openSideMenu()}
                        aria-label="Abrir menú de navegación"
                        aria-haspopup="dialog"
                        className="ml-1 grid h-11 w-11 place-content-center lg:hidden rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-6 w-6" aria-hidden="true">
                            <path d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}
