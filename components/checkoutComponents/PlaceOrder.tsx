"use client";
import { useCart } from "@/services/stores/cart";
import React, { useEffect, useState } from "react";
import { useAddressStore } from "../../services/stores/address";
import { useShallow } from "zustand/shallow";
import { provincias } from "@/data/provincias-data";
import { placeOrder } from "@/actions/order/placeOrder";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { OrderTotals } from "@/components/orderComponents/OrderTotals";
import Link from "next/link";

export default function PlaceOrder() {
    const [loaded, setLoaded] = useState<boolean>(false);
    const [error, setError] = useState("");
    const address = useAddressStore((state) => state.address);
    const clearCart = useCart((state) => state.clearCart);
    const syncPrices = useCart((state) => state.syncPrices);
    const router = useRouter();

    const { total, subTotal, taxes, cantProds } = useCart(useShallow((state) => state.getOrderInformation()));

    const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);

    const cart = useCart((state) => state.cart);

    const onPlaceOrder = async () => {
        setIsPlacingOrder(true);
        setError("");

        const productsToOrder = cart.map((product) => ({
            productId: product.id,
            quantity: product.quantity,
            color: product.color,
            aroma: product.fragrance,
            price: product.price,
        }));

        const res = await placeOrder(productsToOrder, address);
        if (!res.ok) {
            // Si cambió algún precio, el carrito se actualiza para que el resumen muestre lo que se va a cobrar.
            if (res.prices) syncPrices(res.prices);
            setIsPlacingOrder(false);
            setError(res.message ?? "No se pudo crear el pedido.");
            return;
        }

        clearCart();
        router.replace(`/pedidos/${res.dataOrder.id}`);
    };

    useEffect(() => {
        setLoaded(true);
    }, []);

    if (!loaded)
        return (
            <section className="grid h-fit place-content-center rounded-card border border-cream-200 bg-night-card p-10" role="status">
                <Spinner className="text-amber-500" />
                <span className="sr-only">Cargando pedido</span>
            </section>
        );

    const provincia = provincias.find((p) => p.id === address.provincia)?.nombre ?? address.provincia;

    return (
        <section className="h-fit rounded-card border border-cream-200 bg-night-card p-6 md:sticky md:top-28">
            <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl text-ink">Entrega</h2>
                <Link href="/checkout/address" className="text-sm text-amber-300 underline-offset-4 hover:underline">
                    Cambiar
                </Link>
            </div>
            <address className="mt-3 text-sm not-italic leading-6 text-ink-soft">
                <span className="block text-ink">
                    {address.nombre} {address.apellido}
                </span>
                {address.direccion}
                <br />
                {address.codigoPostal} {address.ciudad}, {provincia}
                <br />
                {address.telefono}
            </address>

            <div className="my-6 h-px bg-cream-200" />

            <h2 className="mb-5 font-serif text-2xl text-ink">Resumen</h2>
            <OrderTotals count={cantProds} subTotal={subTotal} tax={taxes} total={total} />

            <p className="mt-6 text-xs leading-5 text-ink-soft">
                Al generar el pedido aceptás nuestros <span className="underline">términos y condiciones</span> y nuestra{" "}
                <span className="underline">política de privacidad</span>.
            </p>

            {error && (
                <p role="alert" className="mt-3 text-sm font-medium text-terracotta-400">
                    {error}
                </p>
            )}

            <Button type="button" onClick={onPlaceOrder} disabled={isPlacingOrder} loading={isPlacingOrder} size="lg" className="mt-4 w-full">
                {isPlacingOrder ? "Generando pedido…" : "Generar pedido"}
            </Button>
        </section>
    );
}
