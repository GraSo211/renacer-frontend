import { PageHeading } from "@/components/ui/PageHeading";
import React from "react";

import Link from "next/link";
import { CartPriceSync } from "@/components/cartComponents/CartPriceSync";
import ProductsInCart from "../../components/cartComponents/ProductsInCart";
import OrderSummary from "../../components/cartComponents/OrderSummary";

export default function Page() {
    return (
        <main className="flex justify-center px-6 pb-16 sm:px-10">
            <div className="flex w-full max-w-[1000px] flex-col">
                <PageHeading
                    eyebrow="Tu compra"
                    title="Carrito"
                    className="mt-8"
                    action={
                        <Link href="/productos" className="text-sm text-amber-300 underline-offset-4 hover:underline">
                            Seguir comprando
                        </Link>
                    }
                />
                <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                    <section aria-label="Productos en el carrito">
                        <CartPriceSync />
                        <ProductsInCart />
                    </section>

                    <OrderSummary />
                </div>
            </div>
        </main>
    );
}
