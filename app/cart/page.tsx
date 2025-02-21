import React from "react";

import Link from "next/link";
import ProductsInCart from "../components/cartComponents/ProductsInCart";


export default function Page() {



    return (
        <main className="flex justify-center   px-10 sm:px-0">
            <div className="flex flex-col  ">
                <h1 className={`font-bold text-2xl 2xl:text-4xl mt-3  `}>Carrito</h1>
                <div className="grid grid-col-1 sm:grid-cols-2 gap-10 md:w-[1000px] ">
                    {/* Carrito */}
                    <section className="flex flex-col mt-5 ">
                        <span className="text-xl">Agregar mas items</span>
                        <Link href="/productos" className="underline b-5">
                            Continuar Comprando
                        </Link>


                        <ProductsInCart></ProductsInCart>
             
                    </section>

                    {/* Checkout */}
                    <section className="bg-white rounded-xl shadow-xl p-7 h-fit">
                        <h2 className="text-2xl mb-2">Resumen de Pedido</h2>
                        <div className="grid grid-cols-2  ">
                            <span>Nro. Productos</span>
                            <span className="text-right">{5}</span>

                            <span>Subtotal</span>
                            <span className="text-right">$ 100</span>

                            <span>Impuestos</span>
                            <span className="text-right">$ 100</span>

                            <span className="mt-5 text-2xl">Total:</span>
                            <span className=" mt-5 text-2xl text-right">{5}</span>
                        </div>

                        <div className="mt-5 mb-2 w-full">
                            <Link href={"/checkout/address"} className="flex rounded border justify-center bg-blue-600 text-white hover:bg-blue-700 p-2 ">
                                Checkout
                            </Link>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
