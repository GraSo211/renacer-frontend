import React from "react";

import Image from "next/image";
import clsx from "clsx";
import { IoCardOutline } from "react-icons/io5";

const productsInCart = [
    {
        id: "1",
        name: "Laptop Gamer X500",
        category: "Electrónica",
        description: "Laptop de alto rendimiento con procesador Intel i9 y tarjeta gráfica RTX 4070.",
        image: ["https://res.cloudinary.com/dwseaaok1/image/upload/v1736997053/re-zero-emilia.jpg_20250116001053.jpg"],
        price: 2499.99,
    },
    {
        id: "2",
        name: "Auriculares Inalámbricos Pro",
        category: "Audio",
        description: "Auriculares con cancelación de ruido y hasta 30 horas de batería.",
        image: ["https://res.cloudinary.com/dwseaaok1/image/upload/v1736997053/re-zero-emilia.jpg_20250116001053.jpg"],
        price: 199.99,
    },
    {
        id: "3",
        name: "Silla Ergonómica Office",
        category: "Muebles",
        description: "Silla de oficina con soporte lumbar ajustable y reposabrazos acolchonados.",
        image: ["https://res.cloudinary.com/dwseaaok1/image/upload/v1736997053/re-zero-emilia.jpg_20250116001053.jpg"],
        price: 349.99,
    },
    {
        id: "4",
        name: "Smartwatch FitMax",
        category: "Wearables",
        description: "Reloj inteligente con monitoreo de salud y GPS integrado.",
        image: ["https://res.cloudinary.com/dwseaaok1/image/upload/v1736997053/re-zero-emilia.jpg_20250116001053.jpg"],
        price: 129.99,
    },
    {
        id: "5",
        name: "Mochila Antirrobo Urbana",
        category: "Accesorios",
        description: "Mochila impermeable con compartimientos ocultos y puerto USB.",
        image: ["https://res.cloudinary.com/dwseaaok1/image/upload/v1736997053/re-zero-emilia.jpg_20250116001053.jpg"],
        price: 59.99,
    },
];

import type { Metadata } from 'next'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
 const {id}: {id:string} = await params;
   return { title: "Pedido: "+ id }
}


interface Props {
    params:Promise<{ id: string}>; 
}

export default async function Page({ params }: Props) {
    const { id }:{id:string} = await params;

    // queda verificar
    // redirect

    return (
        <div className="flex justify-center items-center  px-10 sm:px-0">
            <div className="flex flex-col  ">
                <h1 className={`font-bold text-2xl  2xl:text-4xl `}>Pedido #{id}</h1>
                <div className="grid grid-col-1 sm:grid-cols-2 gap-10 md:w-[1000px] ">
                    {/* Carrito */}
                    <section className="flex flex-col mt-5 ">
                        <div
                            className={clsx("flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5", {
                                "bg-red-500": false,
                                "bg-green-500": true,
                            })}
                        >
                            <IoCardOutline size={30}></IoCardOutline>
                            <span className="mx-2">Pendiente De Pago</span>
                            <span className="mx-2">Pagada</span>
                        </div>

                        {/* Items */}
                        {productsInCart.map((product) => (
                            <div key={product.id} className="flex mb-5 ">
                                <Image src={product.image[0]} width={100} height={100} alt={product.name} className="mr-5 rounded w-[100px] h-[100px] object-contain"></Image>
                                <div className="  w-full">
                                    <p>{product.name}</p>
                                    <p>$ {product.price} * 3</p>
                                    <p className="font-bold">Subtotal: {(product.price * 3).toPrecision(6)}</p>
                                    <button className="underline mt-3"> Remover </button>
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* Checkout and Address */}
                    <section className="bg-white rounded-xl shadow-xl p-7 h-fit">
                        <h2 className="text-2xl mb-2 font-bold ">Direccion de Entrega</h2>
                        <div>
                            <p>Santiago Gramaglia Sola</p>
                            <p>Rafael de xd</p>
                            <p>Capital xd</p>
                            <p>Ciudad xd</p>
                            <p>provincia xd</p>
                            <p>cp xd</p>
                            <p>211.432</p>
                        </div>
                        <div className="w-full h-0.5 rounded bg-gray-200 my-5"></div>

                        <h2 className="text-2xl mb-2 font-bold">Resumen de Pedido</h2>
                        <div className="grid grid-cols-2  ">
                            <span>Nro. Productos</span>
                            <span className="text-right">{productsInCart.length}</span>

                            <span>Subtotal</span>
                            <span className="text-right">$ 100</span>

                            <span>Impuestos</span>
                            <span className="text-right">$ 100</span>

                            <span className="mt-5 text-2xl">Total:</span>
                            <span className=" mt-5 text-2xl text-right">{productsInCart.length}</span>
                        </div>
                        <span></span>
                        <div className="mt-5 mb-2 w-full">
                            <div
                                className={clsx("flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5", {
                                    "bg-red-500": false,
                                    "bg-green-500": true,
                                })}
                            >
                                <IoCardOutline size={30}></IoCardOutline>
                                <span className="mx-2">Pendiente De Pago</span>
                                <span className="mx-2">Pagada</span>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
