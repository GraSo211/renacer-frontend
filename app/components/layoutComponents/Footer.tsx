import Image from "next/image";
import Link from "next/link";
export default function Footer() {
    return (
        <>
            <footer className="w-full bg-black text-white p-10  flex flex-col items-center justify-center  gap-2 xl:h-[125px] 2xl:h-[180px]">
                <div className="flex flex-row gap-5 w-full justify-center">
                    <a href={"https://instagram.com/renacer.velasyaromas"} className="xl:hover:brightness-150" target="_blank">
                        <Image src="/images/instagram.svg" alt="Logo Instagram" className="w-8 2xl:w-12" width={40} height={40}></Image>
                    </a>
                    <a href={"https://wa.me/??changeinfuture"} target="_blank" className="xl:hover:brightness-150">
                        <Image src="/images/whatsapp.svg" alt="Logo whatsapp" className="w-8  2xl:w-12" width={40} height={40}></Image>
                    </a>
                </div>

                <div className="flex flex-col gap-2 w-1/4">
                    <nav className={`w-full flex flex-row justify-center items-center    text-center  text-white text-xs gap-10  2xl:text-base `}>
                        <Link className=" font-bold xl:hover:text-neutral-700 " href="/">
                            Inicio
                        </Link>
                        <Link className=" font-bold xl:hover:text-neutral-700" href="/productos">
                            Productos
                        </Link>
                        <Link className=" font-bold xl:hover:text-neutral-700" href="/aromas">
                            Aromas
                        </Link>
                    </nav>
                </div>
                <p className="text-center text-xs 2xl:text-lg">renacervelasyaromas@gmail.com</p>
                <p className="text-center text-xs 2xl:text-lg">© Copyright RENACER - Velas y Aromas - 2024</p>
            </footer>
            <div className="w-full h-[1px] bg-white"></div>
        </>
    );
}
