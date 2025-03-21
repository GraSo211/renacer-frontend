"use client";

import { Dancing_Script, Montserrat } from "next/font/google";
import { useEffect, useState } from "react";
import Link from "next/link";

import { usePathname } from "next/navigation";
import { useSideMenu } from "../../services/stores/sideMenu";
import { IoCartOutline, IoMenuOutline } from "react-icons/io5";
import { useCart } from "../../services/stores/cart";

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
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setLoaded(true);
    }, []);

    useEffect(() => {
        const scrolled = () => {
            if (window.scrollY > 0) {
                setScroll(true);
            } else {
                setScroll(false);
            }
        };

        window.addEventListener("scroll", scrolled);
        return () => {
            window.removeEventListener("scroll", scrolled);
        };
    }, []);

    const headerClass = `${pathName === "/" ? "fixed" : "sticky bg-black"} ${scroll && pathName === "/" ? " bg-black/40 " : ""}    `;

    return (
        <header className={`${headerClass}   w-full z-50 md:h-28  top-0 `}>
            <div className="w-full h-full flex flex-row items-center z-40 justify-around xl:justify-evenly ">
                <article className="flex items-center justify-center z-40 w-1/3 ">
                    <Link style={{ backgroundImage: "url(/images/logo.svg)" }} href={"/"} className={`rounded-full bg-black/40  w-14 h-14 bg-cover 2xl:w-20 2xl:h-20 `}></Link>
                </article>

                <div className="w-1/3 text-center">
                    <Link href={"/"} className={`${roboto.className} flex  flex-col   bottom-12 text-center z-40 [text-shadow:1px_1px_0_black] text-white text-2xl xl:text-5xl 2xl:text-6xl `}>
                        Renacer <span className={`${monserrat.className} self text-xs xl:text-base 2xl:text-lg `}>Velas y Aromas</span>
                    </Link>
                </div>
                <div className="w-1/3 flex justify-end gap-3 pr-6 items-center">
                    <Link href={"/cart"} className="relative">
                        {loaded && totalItems > 0 && (
                            <span className="absolute text-white rounded-full right-1.5 -z-10 -top-2.5 text-sm  grid place-content-center w-6 h-6   bg-blue-500">{totalItems}</span>
                        )}
                        <IoCartOutline size={40} className="text-white  cursor-pointer " />
                    </Link>

                    <IoMenuOutline onClick={() => openSideMenu()} className="z-50 text-white cursor-pointer " size={50} />
                </div>
            </div>
        </header>
    );
}
