"use client";
import React, { useState } from "react";
import Image from "next/image";
import { RiBankFill } from "react-icons/ri";
import { IoCardOutline } from "react-icons/io5";

import MercadoPago from "@/components/pagosComponents/mercado-pago/MercadoPago";
import { getPreference } from "@/actions/payment/mercado-pago/getPreference";
import OrderStatus from "./OrderStatus";
import Transferencia from "../pagosComponents/transferencia/Transferencia";
import MercadoPagoLogo from "../pagosComponents/mercado-pago/MercadoPagoLogo";

interface Order {
    id: string;
    subTotal: number;
    tax: number;
    total: number;
    itemsInOrder: number;
    created_at: string; // ISO date string
    updated_at: string; // ISO date string
    user: User;
    orderItems: OrderItem[];
    orderAddress: OrderAddress;
    paid: boolean;
    ok?: boolean;
    controlled: boolean;
}
interface User {
    id: string;
}

interface OrderItem {
    id: string;
    quantity: number;
    price: number;
    color: string;
    aroma: string;
    product: Product;
}

interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    images: string[];
    price: number;
    slug: string;
}

interface OrderAddress {
    id: string;
    nombre: string;
    apellido: string;
    direccion: string;
    codigoPostal: string;
    ciudad: string;
    provincia: string;
    pais: string;
    telefono: string;
}

interface Props {
    order: Order;
}

type MedioDePago = "" | "MP" | "TF";

export default function DataPedido({ order }: Props) {
    const [pagar, setPagar] = useState<boolean>(false);
    const [medioDePago, setMedioDePago] = useState<MedioDePago>("");
    const [preferenceId, setPreferenceId] = useState<string>("");
    const [cargandoMP, setCargandoMP] = useState<boolean>(false);
    const [errorMP, setErrorMP] = useState<string>("");

    const habilitarSeccionPagar = () => {
        setPagar(!pagar);
    };

    const pagarMercadoPago = async () => {
        setCargandoMP(true);
        setErrorMP("");
        const res = await getPreference(order.id);
        setCargandoMP(false);
        if (!res.ok) {
            setErrorMP(res.message);
            return;
        }
        setPreferenceId(res.preferenceId);
        setMedioDePago("MP");
    };

    const pagarTransferencia = () => {
        setMedioDePago("TF");
    };

    return (
        <div className="grid grid-col-1 sm:grid-cols-2 gap-10 md:w-[1000px]">
            {!pagar ? (
                /* Carrito */
                <section className="flex flex-col mt-5">
                    <OrderStatus paid={order.paid} />

                    {/* Items */}
                    <ul className="flex flex-col gap-4">
                        {order.orderItems.map((orderItem) => (
                            <li key={orderItem.id} className="flex gap-4 rounded-card border border-cream-200 bg-night-card p-3 shadow-soft">
                                <Image
                                    src={orderItem.product.images[0]}
                                    width={100}
                                    height={100}
                                    alt={orderItem.product.name}
                                    className="rounded-lg w-[100px] h-[100px] object-cover"
                                />
                                <div className="w-full flex flex-col gap-1">
                                    <p className="font-semibold text-ink">{orderItem.product.name}</p>
                                    <p className="text-ink-soft">
                                        $ {orderItem.price} x {orderItem.quantity}
                                    </p>
                                    <p className="font-bold text-terracotta-600">Subtotal: $ {orderItem.price * orderItem.quantity}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            ) : (
                /*Metodos de Pago */
                <section className="flex flex-col mt-6 gap-5">
                    <div className="flex items-center rounded-full py-2 px-4 text-xs font-bold bg-amber-500 text-white shadow-soft w-fit">
                        <IoCardOutline size={24} aria-hidden="true" />
                        <span className="ml-2">Métodos de Pago</span>
                    </div>

                    <div className="flex flex-col gap-4">
                        <button
                            onClick={pagarMercadoPago}
                            disabled={cargandoMP}
                            aria-busy={cargandoMP}
                            className="disabled:opacity-60 disabled:cursor-wait flex items-center justify-center gap-2 border cursor-pointer p-3 rounded-full bg-amber-400 hover:bg-amber-300 text-[color:var(--button-on-amber)] font-semibold border-amber-400 hover:border-amber-300 shadow-soft transition duration-200"
                        >
                            <MercadoPagoLogo /> <p className="w-[40%] text-left">{cargandoMP ? "Cargando…" : "Mercado Pago"}</p>
                        </button>
                        {errorMP && (
                            <p role="alert" className="text-sm font-semibold text-terracotta-600">
                                {errorMP}
                            </p>
                        )}

                        <button
                            onClick={pagarTransferencia}
                            className="flex items-center justify-center gap-2 border cursor-pointer p-3 rounded-full bg-sage-300 hover:bg-sage-400 text-white font-semibold border-sage-300 hover:border-sage-400 shadow-soft transition duration-200"
                        >
                            <RiBankFill size={26} aria-hidden="true" /> <p className="w-[45%]">Transferencia Bancaria</p>
                        </button>
                    </div>
                </section>
            )}

            {/* Checkout and Address */}
            <section className="bg-night-card rounded-card shadow-lift px-7 h-fit mb-5 border border-cream-200 py-7">
                <h2 className="text-2xl mb-2 font-bold text-ink">Dirección de Entrega</h2>
                <div className="text-ink-soft space-y-0.5">
                    <p>{order.orderAddress.nombre + order.orderAddress.apellido}</p>
                    <p>{order.orderAddress.direccion}</p>
                    <p>{order.orderAddress.ciudad}</p>
                    <p>{order.orderAddress.provincia}</p>
                    <p>{order.orderAddress.pais}</p>
                    <p>{order.orderAddress.codigoPostal}</p>
                    <p>{order.orderAddress.telefono}</p>
                </div>
                <div className="w-full h-0.5 rounded bg-cream-200 my-5"></div>

                <h2 className="text-2xl mb-2 font-bold text-ink">Resumen de Pedido</h2>
                <dl className="grid grid-cols-2 mb-3 text-ink">
                    <dt className="text-ink-soft">Nro. Productos</dt>
                    <dd className="text-right font-medium">{order.itemsInOrder}</dd>

                    <dt className="text-ink-soft">Subtotal</dt>
                    <dd className="text-right font-medium">$ {order.subTotal}</dd>

                    <dt className="text-ink-soft">Impuestos</dt>
                    <dd className="text-right font-medium">$ {order.tax}</dd>

                    <dt className="mt-5 text-xl font-bold text-ink">Total</dt>
                    <dd className="mt-5 text-xl font-bold text-right text-terracotta-600">$ {order.total}</dd>
                </dl>
                <div className="w-full h-0.5 rounded bg-cream-200 my-3"></div>
                {!order.controlled ? (
                    <div className="font-semibold mb-2 py-3 text-amber-200 bg-amber-400/10 border-l-4 border-amber-400 px-4 rounded-r-lg">
                        Su Pedido se encuentra pendiente de habilitación, una vez se realice la misma se le permitirá pagar.
                    </div>
                ) : !order.paid ? (
                    (medioDePago == "" && (
                        <button onClick={habilitarSeccionPagar} className="border mb-3 p-3 bg-amber-400 hover:bg-amber-300 text-[color:var(--button-on-amber)] font-bold border-amber-400 hover:border-amber-300 w-full rounded-full shadow-soft transition-colors">
                            Pagar
                        </button>
                    )) ||
                    (medioDePago == "MP" && <MercadoPago preferenceId={preferenceId} />) ||
                    (medioDePago == "TF" && <Transferencia orderId={order.id} />)
                ) : (
                    <OrderStatus paid={order.paid} />
                )}
            </section>
        </div>
    );
}
