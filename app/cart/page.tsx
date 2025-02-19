"use client";
import React, { useEffect } from "react";

import Link from "next/link";
import Image from "next/image";
import QuantitySelector from "../components/productComponents/QuantitySelector";
import { redirect } from "next/navigation";
import { useCart } from "../services/cart";

export default function Page() {
    const productsInCart = useCart((state) => state.cart);
    const removeFromCart = useCart((state) => state.removeFromCart);
    /*if (productsInCart.length == 0) {
        redirect("/empty")
    }*/

    useEffect(() => {}, [productsInCart]);

    return (
        <main className="flex justify-center items-center  px-10 sm:px-0">
            <div className="flex flex-col  ">
                <h1 className={`font-bold text-2xl 2xl:text-4xl mt-3  `}>Carrito</h1>
                <div className="grid grid-col-1 sm:grid-cols-2 gap-10 md:w-[1000px] ">
                    {/* Carrito */}
                    <section className="flex flex-col mt-5 ">
                        <span className="text-xl">Agregar mas items</span>
                        <Link href="/productos" className="underline b-5">
                            Continuar Comprando
                        </Link>

                        {/* Items */}
                        {productsInCart.map((product) => (
                            <div key={product.id} className="flex mb-5 border justify-center items-center p-1 rounded-md ">
                                <Image src={product.image} width={100} height={100} alt={product.name} className="mr-5 rounded w-[100px] h-[100px] object-contain"></Image>
                                <div className="  w-full">
                                    <p>{product.name}</p>
                                    <div className="flex gap-10">
                                        <p>{product.color}</p>
                                        <p>{product.fragrance}</p>
                                    </div>

                                    <p>$ {product.price}</p>
                                    <QuantitySelector quantity={product.quantity }></QuantitySelector>
                                    <button className="underline mt-3" onClick={(product) => {}}>
                                        {" "}
                                        Remover{" "}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* Checkout */}
                    <section className="bg-white rounded-xl shadow-xl p-7 h-fit">
                        <h2 className="text-2xl mb-2">Resumen de Pedido</h2>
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
