import { PageHeading } from "@/components/ui/PageHeading";
import React from "react";

import Link from "next/link";
import { CartPriceSync } from "@/components/cartComponents/CartPriceSync";

import ProductsInCart from "../../components/checkoutComponents/ProductsInCart";
import PlaceOrder from "../../components/checkoutComponents/PlaceOrder";

export default function Page() {
    return (
        <main className="flex justify-center items-start px-6 sm:px-10">
            <div className="flex flex-col w-full max-w-[1000px]">
                <PageHeading eyebrow="Checkout" title="Verificar pedido" className="mt-8" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                    {/* Carrito */}
                    <section className="flex flex-col mt-5">
                        <span className="text-lg font-semibold text-ink">Ajustar Elementos</span>
                        <Link href="/cart" className="underline text-amber-400 hover:text-amber-200 mb-4 w-fit">
                            Editar Carrito
                        </Link>

                        <CartPriceSync />
                        <ProductsInCart />
                    </section>

                    {/* Checkout and Address */}
                    <PlaceOrder />
                </div>
            </div>
        </main>
    );
}
