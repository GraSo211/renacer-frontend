"use client";
import { useCart } from "@/services/stores/cart";
import React, { useEffect, useState } from "react";
import { useAddressStore } from "../../services/stores/address";
import { useShallow } from "zustand/shallow";
import clsx from "clsx";
import { provincias } from "@/data/provincias-data";
import { placeOrder } from "@/actions/order/placeOrder";
import { useRouter } from "next/navigation";


export default function PlaceOrder() {
    const [loaded, setLoaded] = useState<boolean>(false);
    const [error, setError] = useState("");
    const address = useAddressStore((state) => state.address);
    const clearCart = useCart((state) => state.clearCart);
    const router = useRouter();

    const { total, subTotal, taxes, cantProds } = useCart(useShallow((state) => state.getOrderInformation()));

    const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);

    const cart = useCart((state) => state.cart);

    const onPlaceOrder = async () => {
        setIsPlacingOrder(true);

        const productsToOrder = cart.map((product) => ({
            productId: product.id,
            quantity: product.quantity,
            color: product.color,
            aroma: product.fragrance,
        }));

        const res = await placeOrder(productsToOrder, address);
        if (!res.ok) {
            setIsPlacingOrder(false);
            setError(res.message);
            console.log("hola");
            return;
        }

        clearCart();
        router.replace("/pedidos/" + res.dataOrder.id);
    };

    useEffect(() => {
        setLoaded(true);
    }, []);
    if (!loaded) return <p>Loading...</p>;
    return (
        <section className="bg-white rounded-xl shadow-xl p-7 h-fit">
            <h2 className="text-2xl mb-2 font-bold ">Direccion de Entrega</h2>
            <div>
                <p>{address.nombre + " " + address.apellido}</p>
                <p>{address.direccion}</p>
                <p>{address.codigoPostal}</p>
                <p>{address.ciudad}</p>
                <p>{provincias.find((p) => p.id === address.provincia)?.nombre}</p>
                <p>{address.pais}</p>
                <p>{address.telefono}</p>
            </div>
            <div className="w-full h-0.5 rounded bg-gray-200 my-5"></div>

            <h2 className="text-2xl mb-2 font-bold">Resumen de Pedido</h2>
            <div className="grid grid-cols-2  ">
                <span>Nro. Productos</span>
                <span className="text-right">{cantProds}</span>

                <span>Subtotal</span>
                <span className="text-right">$ {subTotal}</span>

                <span>Impuestos</span>
                <span className="text-right">$ {taxes}</span>

                <span className="mt-5 text-2xl">Total:</span>
                <span className=" mt-5 text-2xl text-right">$ {total}</span>
            </div>
            <span></span>
            <div className="mt-5 mb-2 w-full">
                <p className="text-xs my-2">
                    Al hacer click en &quot;Generar Pedido&quot;, aceptas nuestros <span className="underline">términos y condiciones</span> y{" "}
                    <span className="underline">politica de privacidad.</span>{" "}
                </p>

                <p className="text-red-500 ">{error}</p>

                <button
                    onClick={onPlaceOrder}
                    disabled={isPlacingOrder}
                    className={clsx("flex rounded border justify-center  text-white  p-2 ", {
                        "bg-gray-500 cursor-not-allowed": isPlacingOrder,
                        "bg-blue-600 hover:bg-blue-700 cursor-pointer": !isPlacingOrder,
                    })}
                >
                    Generar Pedido
                </button>
                
            </div>
        </section>
    );
}
