"use client";

import { useCart } from "@/services/stores/cart";
import Link from "next/link";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
import { Spinner } from "../ui/Spinner";
import { Button } from "../ui/Button";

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
        <section className="rounded-card bg-white p-7 shadow-lift h-fit border border-cream-200">
            <h2 className="text-2xl mb-4 font-bold text-brown-800">Resumen de Pedido</h2>
            {loaded ? (
                <dl className="grid grid-cols-2 gap-y-3 text-ink">
                    <dt className="text-ink-soft">Nro. Productos</dt>
                    <dd className="text-right font-medium">{cantProds}</dd>

                    <dt className="text-ink-soft">Subtotal</dt>
                    <dd className="text-right font-medium">$ {subTotal.toFixed(2)}</dd>

                    <dt className="text-ink-soft">Impuestos</dt>
                    <dd className="text-right font-medium">$ {taxes.toFixed(2)}</dd>

                    <dt className="mt-3 text-xl font-bold text-brown-800">Total</dt>
                    <dd className="mt-3 text-xl font-bold text-right text-terracotta-600">$ {total.toFixed(2)}</dd>
                </dl>
            ) : (
                <div className="grid place-content-center py-6" role="status">
                    <Spinner className="text-amber-500" />
                    <span className="sr-only">Cargando resumen</span>
                </div>
            )}

            <div className="mt-6 w-full">
                <Link href={"/checkout/address"} className="block">
                    <Button className="w-full" size="lg">
                        Finalizar Compra
                    </Button>
                </Link>
            </div>
        </section>
    );
}
