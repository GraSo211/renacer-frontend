import Image from "next/image";
import Link from "next/link";

export default function notFound() {
    return (
        <div className="w-full h-full flex items-center justify-center gap-5 flex-col py-10">
            <section className="flex justify-center items-center gap-4">
                <div className="">
                    <Image src={"/images/candle.gif"} height={100} width={50} className="h-auto" alt="Vela encendida" unoptimized />
                </div>
                <div className="flex flex-col items-center justify-center">
                    <h1 className="text-6xl text-terracotta-600 font-bold">404</h1>
                    <span className="text-ink-soft">Página no encontrada</span>
                </div>
                <div className="">
                    <Image src={"/images/candle.gif"} height={100} width={50} className="h-auto" alt="Vela encendida" unoptimized />
                </div>
            </section>
            <Link href={"/"} className="text-2xl underline text-amber-700 hover:text-amber-800">
                Regresar
            </Link>
        </div>
    );
}
