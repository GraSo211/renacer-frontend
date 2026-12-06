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
            <section className="grid place-content-center rounded-card bg-night-card p-10 shadow-lift h-fit" role="status">
                <Spinner className="text-amber-500" />
                <span className="sr-only">Cargando pedido</span>
            </section>
        );

    return (
        <section className="rounded-card bg-night-card p-7 shadow-lift h-fit border border-cream-200">
            <h2 className="text-2xl mb-2 font-bold text-ink">Dirección de Entrega</h2>
            <div className="text-ink-soft space-y-0.5">
                <p>{address.nombre + " " + address.apellido}</p>
                <p>{address.direccion}</p>
                <p>{address.codigoPostal}</p>
                <p>{address.ciudad}</p>
                <p>{provincias.find((p) => p.id === address.provincia)?.nombre}</p>
                <p>{address.pais}</p>
                <p>{address.telefono}</p>
            </div>
            <div className="w-full h-0.5 rounded bg-cream-200 my-5"></div>

            <h2 className="text-2xl mb-2 font-bold text-ink">Resumen de Pedido</h2>
            <dl className="grid grid-cols-2 gap-y-3 text-ink">
                <dt className="text-ink-soft">Nro. Productos</dt>
                <dd className="text-right font-medium">{cantProds}</dd>
                <dt className="text-ink-soft">Subtotal</dt>
                <dd className="text-right font-medium">$ {subTotal.toFixed(2)}</dd>
                <dt className="text-ink-soft">Impuestos</dt>
                <dd className="text-right font-medium">$ {taxes.toFixed(2)}</dd>
                <dt className="mt-3 text-xl font-bold text-ink">Total</dt>
                <dd className="mt-3 text-xl font-bold text-right text-terracotta-600">$ {total.toFixed(2)}</dd>
            </dl>

            <div className="mt-5 mb-2 w-full">
                <p className="text-xs my-2 text-ink-soft">
                    Al hacer click en &quot;Generar Pedido&quot;, aceptas nuestros <span className="underline">términos y condiciones</span> y{" "}
                    <span className="underline">política de privacidad.</span>
                </p>

                {error && (
                    <p role="alert" className="text-terracotta-600 font-medium mb-2">
                        {error}
                    </p>
                )}

                <Button type="button" onClick={onPlaceOrder} disabled={isPlacingOrder} loading={isPlacingOrder} size="lg" className="w-full">
                    {isPlacingOrder ? "Generando pedido..." : "Generar Pedido"}
                </Button>
            </div>
        </section>
    );
}
