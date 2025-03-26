import styles from "./style.module.css";
import Link from "next/link";
import Cartel from "../components/homeComponents/Cartel";
import Carrousel from "../components/homeComponents/Carrousel";


import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Home | Renacer - Tienda de Velas y Aromas",
    
};


export default function Home() {

    return (
        <main className="w-full">
            <section className="w-full  ">
                <section className=" xl:h-screen  flex flex-col  ">
                    <div className="grid h-[70%]  ">
                        <Carrousel></Carrousel>
                    </div>

                    {/*ACA ESTAN LOS MENSAJITOS*/}
                    <div className="  w-full  h-full   flex justify-center items-center ">
                        <div className="flex  items-center justify-around flex-col w-full xl:w-[90%] 2xl:w-[60%]  gap-5   p-1  xl:flex-row">
                            <Cartel titulo="Velas Artesanales" texto="Nuestras velas artesanales creadas con cuidado y dedicación para brindarte una experiencia única de aromas y luz.">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    className="w-1/4 self-start"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    width="80"
                                    height="80"
                                    strokeWidth=".5"
                                >
                                    <path d="M9 21h6v-9a1 1 0 0 0 -1 -1h-4a1 1 0 0 0 -1 1v9z"></path>
                                    <path d="M12 3l1.465 1.638a2 2 0 1 1 -3.015 .099l1.55 -1.737z"></path>
                                </svg>
                            </Cartel>

                            <Cartel titulo="Aromas Inspiradores" texto="Nuestras velas están diseñadas para elevar el ambiente de tu hogar con fragancias que inspiran y reconfortan.">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    className="w-1/4 self-start"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    width="80"
                                    height="80"
                                    strokeWidth=".5"
                                >
                                    {" "}
                                    <path d="M10 6v3"></path> <path d="M14 6v3"></path> <path d="M5 9m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"></path>{" "}
                                    <path d="M12 15m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path> <path d="M9 3h6v3h-6z"></path>{" "}
                                </svg>
                            </Cartel>

                            <Cartel titulo="Calidad Premium" texto="Celebra momentos especiales con nuestras velas premium diseñadas para crear atmósferas encantadoras.">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-1/4 self-start"
                                    width="80"
                                    height="80"
                                    strokeWidth=".5"
                                >
                                    <path d="M6 5h12l3 5l-8.5 9.5a.7 .7 0 0 1 -1 0l-8.5 -9.5l3 -5"></path>
                                    <path d="M10 12l-2 -2.2l.6 -1"></path>
                                </svg>
                            </Cartel>
                        </div>
                    </div>
                </section>

                {/*ACA ESTA EL MENSAJE DEL BACKGROUND QUE SE MUEVE */}
                <div
                    className={`${styles.background}  flex items-center justify-center filter saturate-100 opacity-95   bg-no-repeat bg-fixed bg-cover w-full bg-center min-h-96`}
                >
                    <h2 className="text-white [text-shadow:_2px_2px_0_black] text-center w-3/4 xl:w-full xl:text-xl 2xl:text-2xl ">
                        Enciende la esencia espiritual con fragancias que iluminan el corazón
                    </h2>
                </div>
            </section>

            <section className="w-full  flex justify-center">
                <div className="w-3/5 min-h-full flex flex-col gap-8 items-center  mt-7">
                    {/*ACA ESTA EL TITULO DE LAS CATEGORIAS */}
                    <div className="flex flex-col justify-center items-center gap-2">
                        <h1 className={` xl:text-2xl 2xl:text-3xl font-bold `}>Categorias</h1>
                        <span className="h-[1px] bg-black w-10  "></span>
                    </div>

                    {/*ACA ESTAN LAS CATEGORIAS */}
                    <div className={` w-10/12 grid  place-items-center mb-10 grid-cols-1 gap-5  xl:grid-cols-3  `}>
                        <div>
                            <Link
                                href={"/productos/envase"}
                                className={`${styles.fadeUp} w-48 aspect-square   flex justify-center items-center  bg-[url(/images/velaC.webp)] bg-cover xl:hover:before:content-['Velas_en_Envase'] xl:hover:before:text-center  xl:hover:before:flex xl:hover:before:items-center hover:before:justify-center  xl:hover:before:text-white xl:hover:before:w-full xl:hover:before:h-full xl:hover:before:content-center xl:hover:before:backdrop-blur-sm xl:hover:before:text-4xl 2xl:hover:before:text-4xl 2xl:w-80    `}
                            ></Link>
                            <h3 className="text-center xl:hidden">Velas en envase</h3>
                        </div>
                        <div>
                            <Link
                                href={"/productos/molde"}
                                className={`${styles.fadeUp} w-48  aspect-square  flex justify-center items-center  bg-[url(/images/velaM.webp)] bg-cover xl:hover:before:content-['Velas_de_Molde'] xl:hover:before:text-center  xl:hover:before:flex xl:hover:before:items-center xl:hover:before:justify-center  xl:hover:before:text-white xl:hover:before:w-full xl:hover:before:h-full xl:hover:before:content-center xl:hover:before:backdrop-blur-sm xl:hover:before:text-4xl 2xl:hover:before:text-4xl 2xl:w-80  `}
                            ></Link>
                            <h3 className="text-center xl:hidden">Velas de molde</h3>
                        </div>
                        <div>
                            <Link
                                href={""}
                                className={`${styles.fadeUp} w-48 aspect-square   flex justify-center items-center  bg-[url(/images/esencias.webp)] bg-cover xl:hover:before:content-['Esencias_Proximamente'] xl:hover:before:text-center  xl:hover:before:flex xl:hover:before:items-center xl:hover:before:justify-center  xl:hover:before:text-white xl:hover:before:w-full xl:hover:before:h-full xl:hover:before:content-center xl:hover:before:backdrop-blur-sm xl:hover:before:text-2xl 2xl:hover:before:text-4xl 2xl:w-80  `}
                            ></Link>
                            <h3 className="text-center xl:hidden">
                                Esencias
                                <br />
                                Proximamente...
                            </h3>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
