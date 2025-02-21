import Image from "next/image";
import Link from "next/link";

export default function notFound() {
    return (
        <div className="w-full h-full flex items-center justify-center  gap-5 flex-col">
            <section className="flex justify-center items-center  ">
                <div className="">
                    <Image src={"/images/candle.gif"} height={100} width={50} className="h-auto" alt={`A gif of candle!`}  unoptimized/>
                </div>
                <div className=" flex flex-col  items-center justify-center  w-full">
                    <h1 className="text-6xl text-red-600 ">404</h1>
                    <span>Not Found</span>
                </div>
                <div className="">
                    <Image src={"/images/candle.gif"} height={100} width={50} className=" h-auto" alt={`A gif of candle!`} unoptimized/>
                </div>
            </section>
            <Link href={"/"} className="text-2xl underline text-blue-500 hover:text-blue-700 ">
                Regresar
            </Link>
        </div>
    );
}
