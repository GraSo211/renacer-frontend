"use client";

import { useCart } from "@/services/stores/cart";
import Link from "next/link";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";

export default function OrderSummary() {
    const { total, subTotal, taxes, cantProds } = useCart(useShallow((state) => state.getOrderInformation()));
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        setLoaded(true);
    }, []);

    if(loaded&& cantProds === 0){
        redirect("/empty");
    }

    return (
        <section className="bg-white rounded-xl shadow-xl p-7 h-fit">
            <h2 className="text-2xl mb-2">Resumen de Pedido</h2>
            {loaded ? (
                <div className="grid grid-cols-2  ">
                    <span>Nro. Productos</span>
                    <span className="text-right">{cantProds}</span>

                    <span>Subtotal</span>
                    <span className="text-right">$ {subTotal}</span>

                    <span>Impuestos</span>
                    <span className="text-right">$ {taxes}</span>

                    <span className="mt-5 text-2xl">Total:</span>
                    <span className=" mt-5 text-2xl text-right">$ {total}</span>
                </div>
            ) : (
                <span className="text-center ">Loading...</span>
            )}

            <div className="mt-5 mb-2 w-full">
                <Link href={"/checkout/address"} className="flex rounded border justify-center bg-blue-600 text-white hover:bg-blue-700 p-2 ">
                    Finalizar Compra
                </Link>
            </div>
        </section>
    );
}
