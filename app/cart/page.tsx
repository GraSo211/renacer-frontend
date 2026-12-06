import { PageHeading } from "@/components/ui/PageHeading";
import React from "react";

import Link from "next/link";
import { CartPriceSync } from "@/components/cartComponents/CartPriceSync";
import ProductsInCart from "../../components/cartComponents/ProductsInCart";
import OrderSummary from "../../components/cartComponents/OrderSummary";

export default function Page() {
    return (
        <main className="flex justify-center px-6 sm:px-10">
            <div className="flex flex-col w-full max-w-[1000px]">
                <PageHeading eyebrow="Tu compra" title="Carrito" className="mt-8" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    {/* Carrito */}
                    <section className="flex flex-col mt-5">
                        <span className="text-xl font-semibold text-ink">Agregar más items</span>
                        <Link href="/productos" className="underline text-amber-400 hover:text-amber-200 mb-4 w-fit">
                            Continuar Comprando
                        </Link>

                        <CartPriceSync />
                        <ProductsInCart />
                    </section>

                    {/* Checkout */}
                    <OrderSummary />
                </div>
            </div>
        </main>
    );
}
