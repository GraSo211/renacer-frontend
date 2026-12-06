"use client";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { IoCartOutline, IoCloseOutline, IoHeartOutline, IoHelpCircleOutline, IoHomeOutline, IoLogInOutline, IoLogOutOutline, IoPersonOutline, IoTicketOutline } from "react-icons/io5";
import { GiCandleHolder } from "react-icons/gi";
import { BiSolidSprayCan } from "react-icons/bi";
import { useSideMenu } from "../../services/stores/sideMenu";
import { signOut, useSession } from "next-auth/react";
import { clsx } from "clsx";
import { FaUsers } from "react-icons/fa6";
import { SearchForm } from "@/components/catalogComponents/SearchForm";
import { CATEGORIES } from "@/data/categories";

const linkBase =
    "flex items-center gap-3 rounded-xl px-4 py-3 text-lg text-ink transition-colors hover:bg-cream-200 focus-visible:outline-3 focus-visible:outline-amber-400";

export const SideBar = () => {
    const isSideMenuOpen = useSideMenu((state) => state.isSideMenuOpen);
    const closeMenu = useSideMenu((state) => state.closeSideMenu);

    const { data: session } = useSession();
    const isAuthenticated = !!session?.user;
    const isAdmin = session?.user?.role === "ADMIN";

    const navRef = useRef<HTMLElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    const handleExit = () => {
        signOut();
        closeMenu();
    };

    // Cerrar con tecla Escape + trampa de foco (WCAG 2.1.2)
    useEffect(() => {
        if (!isSideMenuOpen) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                closeMenu();
                return;
            }
            if (e.key !== "Tab") return;

            const focusables = navRef.current?.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            if (!focusables || focusables.length === 0) return;

            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isSideMenuOpen, closeMenu]);

    // Enfocar el botón de cierre al abrir
    useEffect(() => {
        if (isSideMenuOpen) {
            closeRef.current?.focus();
        }
    }, [isSideMenuOpen]);

    // Bloquear el scroll del fondo mientras está abierto
    useEffect(() => {
        if (isSideMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isSideMenuOpen]);

    return (
        <>
            {isSideMenuOpen && (
                <div
                    className="fixed top-0 left-0 w-screen h-screen z-[55] bg-brown-900/50"
                    onClick={() => closeMenu()}
                    aria-hidden="true"
                ></div>
            )}

            <nav
                ref={navRef}
                role="dialog"
                aria-modal="true"
                aria-label="Menú de navegación"
                className={clsx(
                    "fixed p-5 right-0 top-0 w-full lg:w-[500px] h-screen bg-cream-50 z-[60] shadow-2xl transform transition-transform duration-300 overflow-y-auto",
                    isSideMenuOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <button
                    ref={closeRef}
                    type="button"
                    onClick={() => closeMenu()}
                    aria-label="Cerrar menú"
                    className="absolute top-5 right-5 grid h-12 w-12 place-content-center rounded-full text-ink hover:bg-cream-200 transition-colors"
                >
                    <IoCloseOutline size={34} aria-hidden="true" />
                </button>

                <SearchForm id="sidebar-search" className="mt-14" onSearch={() => closeMenu()} />

                {isAdmin && (
                    <>
                        <h2 className="font-semibold text-2xl my-5 text-center text-amber-300">Espacio Administrador</h2>
                        <Link href={"/admin/productos"} className={linkBase} onClick={() => closeMenu()}>
                            <GiCandleHolder size={28} aria-hidden="true" />
                            <span>Productos</span>
                        </Link>
                        <Link href={"/admin/aromas"} className={linkBase} onClick={() => closeMenu()}>
                            <BiSolidSprayCan size={28} aria-hidden="true" />
                            <span>Aromas</span>
                        </Link>
                        <Link href={"/admin/pedidos"} className={linkBase} onClick={() => closeMenu()}>
                            <IoTicketOutline size={28} aria-hidden="true" />
                            <span>Pedidos</span>
                        </Link>
                        <Link href={"/admin/usuarios"} className={linkBase} onClick={() => closeMenu()}>
                            <FaUsers size={28} aria-hidden="true" />
                            <span>Usuarios</span>
                        </Link>
                        <Link href={"/admin/preguntas"} className={linkBase} onClick={() => closeMenu()}>
                            <IoHelpCircleOutline size={28} aria-hidden="true" />
                            <span>Preguntas</span>
                        </Link>
                    </>
                )}

                {!isAuthenticated ? (
                    <Link href={"/auth/login"} className={linkBase} onClick={() => closeMenu()}>
                        <IoLogInOutline size={28} aria-hidden="true" />
                        <span>Ingresar</span>
                    </Link>
                ) : (
                    <>
                        {/* Perfil e historial propio: para todos, también el admin */}
                        {isAdmin && <h2 className="font-semibold text-2xl my-5 text-center text-amber-300">Mi cuenta</h2>}
                        <Link href={"/perfil"} className={linkBase} onClick={() => closeMenu()}>
                            <IoPersonOutline size={28} aria-hidden="true" />
                            <span>Perfil</span>
                        </Link>
                        <Link href={"/pedidos"} className={linkBase} onClick={() => closeMenu()}>
                            <IoTicketOutline size={28} aria-hidden="true" />
                            <span>Mis pedidos</span>
                        </Link>
                        <Link href={"/"} className={linkBase} onClick={handleExit}>
                            <IoLogOutOutline size={28} aria-hidden="true" />
                            <span>Salir</span>
                        </Link>
                    </>
                )}

                <div className="w-full h-px bg-cream-300 my-6"></div>

                <Link href={"/"} className={linkBase} onClick={() => closeMenu()}>
                    <IoHomeOutline size={28} aria-hidden="true" />
                    <span>Inicio</span>
                </Link>
                <Link href={"/productos"} className={linkBase} onClick={() => closeMenu()}>
                    <GiCandleHolder size={28} aria-hidden="true" />
                    <span>Tienda</span>
                </Link>
                <ul aria-label="Categorías" className="mb-1 ml-[3.25rem] flex flex-col border-l border-cream-300">
                    {CATEGORIES.map((c) => (
                        <li key={c.slug}>
                            <Link
                                href={`/productos/${c.slug}`}
                                onClick={() => closeMenu()}
                                className="block rounded-r-xl px-4 py-2.5 text-base text-ink-soft transition-colors hover:bg-cream-200 hover:text-ink focus-visible:outline-3 focus-visible:outline-amber-400"
                            >
                                {c.title}
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link href={"/aromas"} className={linkBase} onClick={() => closeMenu()}>
                    <BiSolidSprayCan size={28} aria-hidden="true" />
                    <span>Aromas</span>
                </Link>
                <Link href={"/cart"} className={linkBase} onClick={() => closeMenu()}>
                    <IoCartOutline size={28} aria-hidden="true" />
                    <span>Carrito</span>
                </Link>
                <Link href={"/favoritos"} className={linkBase} onClick={() => closeMenu()}>
                    <IoHeartOutline size={28} aria-hidden="true" />
                    <span>Favoritos</span>
                </Link>
            </nav>
        </>
    );
};
