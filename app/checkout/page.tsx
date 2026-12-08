import { PageHeading } from "@/components/ui/PageHeading";
import React from "react";

import Link from "next/link";
import { CartPriceSync } from "@/components/cartComponents/CartPriceSync";

import ProductsInCart from "../../components/checkoutComponents/ProductsInCart";
import PlaceOrder from "../../components/checkoutComponents/PlaceOrder";

export default function Page() {
    return (
        <main className="flex items-start justify-center px-6 pb-16 sm:px-10">
            <div className="flex w-full max-w-[1000px] flex-col">
                <PageHeading
                    eyebrow="Checkout"
                    title="Revisá tu pedido"
                    className="mt-8"
                    action={
                        <Link href="/cart" className="text-sm text-amber-300 underline-offset-4 hover:underline">
                            Editar carrito
                        </Link>
                    }
                />
                <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                    <section aria-label="Productos del pedido">
                        <CartPriceSync />
                        <ProductsInCart />
                    </section>

                    <PlaceOrder />
                </div>
            </div>
        </main>
    );
}
