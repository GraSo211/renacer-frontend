"use client";
import Link from "next/link";
import React from "react";
import { IoCartOutline, IoCloseOutline, IoHomeOutline, IoLogInOutline, IoLogOutOutline, IoPersonOutline, IoSearchOutline, IoTicketOutline } from "react-icons/io5";
import { GiCandleHolder } from "react-icons/gi";
import { BiSolidSprayCan } from "react-icons/bi";
import { useSideMenu } from "../../services/stores/sideMenu";
import { signOut, useSession } from "next-auth/react";

import clsx from "clsx";
import { FaUsers } from "react-icons/fa6";

export const SideBar = () => {
    const isSideMenuOpen = useSideMenu((state) => state.isSideMenuOpen);
    const closeMenu = useSideMenu((state) => state.closeSideMenu);

    const { data: session } = useSession();
    const isAuthenticated = !!session?.user;
    const isAdmin = session?.user?.role === "ADMIN";

    const handleExit = () => {
        signOut();
    };

    return (
        <>
            {isSideMenuOpen && (
                <>
                    <div
                        className="fixed top-0 left-0 w-screen h-screen z-50 bg-black opacity-30
            "
                    ></div>
                    <div className=" fixed top-0 left-0 w-screen h-screen z-50 backdrop-filter backdrop-blur-sm " onClick={() => closeMenu()}></div>
                </>
            )}

            <nav
                className={clsx("fixed p-5 right-0 top-0 w-full lg:w-[500px] h-screen bg-white z-[60] shadow-2xl transform transition-all duration-300  overflow-y-scroll ", {
                    "translate-x-full": !isSideMenuOpen,
                })}
            >
                <IoCloseOutline size={50} className="absolute top-5 right-5 cursor-pointer" onClick={() => closeMenu()} />
                <div className="relative mt-14">
                    <IoSearchOutline size={20} className={"absolute top-2 left-2"} />
                    <input type="text" placeholder="Buscar" className="w-full bg-gray-50 rounded pl-10 py-1 pr-10 border-b-2 border-gray-200  text-xl" />
                </div>

                {isAdmin && (
                    <>
                        <h2 className="font-semibold text-2xl my-5 text-center">Espacio Administrador</h2>

                        <Link href={"/admin/productos"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                            <GiCandleHolder size={30} className="top-2 left-2 " />
                            <span className="ml-3 text-xl ">Productos</span>
                        </Link>
                        <Link href={"/admin/aromas"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                            <BiSolidSprayCan size={30} className="top-2 left-2 " />
                            <span className="ml-3 text-xl ">Aromas</span>
                        </Link>

                        <Link href={"/admin/pedidos"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                            <IoTicketOutline size={30} className="top-2 left-2 " />
                            <span className="ml-3 text-xl ">Pedidos</span>
                        </Link>
                        <Link href={"/admin/usuarios"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                            <FaUsers size={30} className="top-2 left-2 " />
                            <span className="ml-3 text-xl ">Usuarios</span>
                        </Link>
                    </>
                )}

                {!isAuthenticated ? (
                    <Link href={"/auth/login"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                        <IoLogInOutline size={30} className="top-2 left-2 " />
                        <span className="ml-3 text-xl ">Ingresar</span>
                    </Link>
                ) : (
                    <>
                        {!isAdmin && (
                            <>
                                <Link href={"/perfil"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                                    <IoPersonOutline size={30} className="top-2 left-2 " />
                                    <span className="ml-3 text-xl ">Perfil</span>
                                </Link>
                                <Link href={"/pedidos"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                                    <IoTicketOutline size={30} className="top-2 left-2 " />
                                    <span className="ml-3 text-xl ">Pedidos</span>
                                </Link>
                            </>
                        )}

                        <Link href={"/"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={handleExit}>
                            <IoLogOutOutline size={30} className="top-2 left-2 " />
                            <span className="ml-3 text-xl ">Salir</span>
                        </Link>
                    </>
                )}

                <div className="w-full h-px bg-gray-200 my-10 rounded-sm"></div>

                <Link href={"/"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                    <IoHomeOutline size={30} className="top-2 left-2 " />
                    <span className="ml-3 text-xl ">Inicio</span>
                </Link>

                <Link href={"/productos"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                    <GiCandleHolder size={30} className="top-2 left-2 " />
                    <span className="ml-3 text-xl ">Productos</span>
                </Link>
                <Link href={"/aromas"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                    <BiSolidSprayCan size={30} className="top-2 left-2 " />
                    <span className="ml-3 text-xl ">Aromas</span>
                </Link>

                <Link href={"/cart"} className="flex items-center mt-10 hover:bg-gray-100 rounded transition-all" onClick={() => closeMenu()}>
                    <IoCartOutline size={30} className="top-2 left-2 " />
                    <span className="ml-3 text-xl ">Carrito</span>
                </Link>
            </nav>
        </>
    );
};
