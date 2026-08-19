import React from "react";

import Link from "next/link";
import ProductsInCart from "../../components/cartComponents/ProductsInCart";
import OrderSummary from "../../components/cartComponents/OrderSummary";

export default function Page() {
    return (
        <main className="flex justify-center px-6 sm:px-10">
            <div className="flex flex-col w-full max-w-[1000px]">
                <h1 className="font-bold text-2xl 2xl:text-4xl mt-8 text-brown-800">Carrito</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    {/* Carrito */}
                    <section className="flex flex-col mt-5">
                        <span className="text-xl font-semibold text-ink">Agregar más items</span>
                        <Link href="/productos" className="underline text-amber-600 hover:text-amber-700 mb-4 w-fit">
                            Continuar Comprando
                        </Link>

                        <ProductsInCart />
                    </section>

                    {/* Checkout */}
                    <OrderSummary />
                </div>
            </div>
        </main>
    );
}
