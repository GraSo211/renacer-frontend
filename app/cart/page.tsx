import React from "react";

import Link from "next/link";
import ProductsInCart from "../../components/cartComponents/ProductsInCart";
import OrderSummary from "../../components/cartComponents/OrderSummary";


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
                    hgola

                        <ProductsInCart></ProductsInCart>
             
                    </section>

                    {/* Checkout */}
                    <OrderSummary></OrderSummary>
                </div>
            </div>
        </main>
    );
}
