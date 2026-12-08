"use client";

import { useCart } from "@/services/stores/cart";
import Link from "next/link";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
import { Spinner } from "../ui/Spinner";
import { OrderTotals } from "../orderComponents/OrderTotals";

export default function OrderSummary() {
    const { total, subTotal, taxes, cantProds } = useCart(useShallow((state) => state.getOrderInformation()));
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        setLoaded(true);
    }, []);

    if (loaded && cantProds === 0) {
        redirect("/empty");
    }

    return (
        <section aria-labelledby="resumen-titulo" className="h-fit rounded-card border border-cream-200 bg-night-card p-6 md:sticky md:top-28">
            <h2 id="resumen-titulo" className="mb-5 font-serif text-2xl text-ink">
                Resumen
            </h2>
            {loaded ? (
                <OrderTotals count={cantProds} subTotal={subTotal} tax={taxes} total={total} />
            ) : (
                <div className="grid place-content-center py-6" role="status">
                    <Spinner className="text-amber-500" />
                    <span className="sr-only">Cargando resumen</span>
                </div>
            )}

            <Link
                href="/checkout/address"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-amber-400 px-8 font-medium text-[color:var(--button-on-amber)] transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
                Finalizar compra
            </Link>
        </section>
    );
}
