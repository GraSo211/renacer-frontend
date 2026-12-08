"use client";
import React, { useState } from "react";
import { IoBusinessOutline } from "react-icons/io5";
import clsx from "clsx";

import MercadoPago from "@/components/pagosComponents/mercado-pago/MercadoPago";
import { getPreference } from "@/actions/payment/mercado-pago/getPreference";
import OrderStatus from "./OrderStatus";
import { ORDER_STATUS_LABEL, type OrderStatus as OrderStatusValue } from "@/types/order";
import Transferencia from "../pagosComponents/transferencia/Transferencia";
import MercadoPagoLogo from "../pagosComponents/mercado-pago/MercadoPagoLogo";
import { OrderLine } from "../orderComponents/OrderLine";
import { OrderTotals } from "../orderComponents/OrderTotals";
import { provincias } from "@/data/provincias-data";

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
    status?: OrderStatusValue;
    couponCode?: string | null;
    discountPercent?: number | null;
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

    const provincia = provincias.find((p) => p.id === order.orderAddress.provincia)?.nombre ?? order.orderAddress.provincia;

    return (
        <div className="grid grid-cols-1 items-start gap-8 pb-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            {!pagar ? (
                <section aria-label="Productos del pedido" className="flex flex-col gap-4">
                    <OrderStatus paid={order.paid} controlled={order.controlled} />
                    {(order.paid || order.controlled) && order.status && (
                        <p className="text-sm text-ink-soft">
                            Estado del envío: <strong className="text-ink">{ORDER_STATUS_LABEL[order.status]}</strong>
                        </p>
                    )}

                    <ul className="flex flex-col gap-3">
                        {order.orderItems.map((orderItem) => (
                            <OrderLine
                                key={orderItem.id}
                                name={orderItem.product.name}
                                image={orderItem.product.images[0]}
                                href={`/producto/${orderItem.product.slug}`}
                                color={orderItem.color}
                                aroma={orderItem.aroma}
                                price={orderItem.price}
                                quantity={orderItem.quantity}
                            />
                        ))}
                    </ul>
                </section>
            ) : (
                <section aria-labelledby="medios-titulo" className="flex flex-col gap-4">
                    <div className="flex items-baseline justify-between gap-3">
                        <h2 id="medios-titulo" className="font-serif text-2xl text-ink">
                            Elegí cómo pagar
                        </h2>
                        <button type="button" onClick={habilitarSeccionPagar} className="text-sm text-amber-300 underline-offset-4 hover:underline">
                            Ver productos
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={pagarMercadoPago}
                        disabled={cargandoMP}
                        aria-busy={cargandoMP}
                        aria-pressed={medioDePago === "MP"}
                        className={clsx(
                            "flex min-h-16 items-center gap-4 rounded-card border bg-night-card px-5 text-left transition-colors disabled:cursor-wait disabled:opacity-60",
                            medioDePago === "MP" ? "border-amber-400" : "border-cream-200 hover:border-cream-300"
                        )}
                    >
                        <span className="grid w-20 shrink-0 place-content-center">
                            <MercadoPagoLogo />
                        </span>
                        <span className="flex flex-col">
                            <span className="font-medium text-ink">{cargandoMP ? "Cargando…" : "Mercado Pago"}</span>
                            <span className="text-sm text-ink-soft">Pagás en el sitio de Mercado Pago</span>
                        </span>
                    </button>
                    {errorMP && (
                        <p role="alert" className="text-sm font-medium text-terracotta-400">
                            {errorMP}
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={pagarTransferencia}
                        aria-pressed={medioDePago === "TF"}
                        className={clsx(
                            "flex min-h-16 items-center gap-4 rounded-card border bg-night-card px-5 text-left transition-colors",
                            medioDePago === "TF" ? "border-amber-400" : "border-cream-200 hover:border-cream-300"
                        )}
                    >
                        <span className="grid w-20 shrink-0 place-content-center text-ink-soft">
                            <IoBusinessOutline size={20} aria-hidden="true" />
                        </span>
                        <span className="flex flex-col">
                            <span className="font-medium text-ink">Transferencia bancaria</span>
                            <span className="text-sm text-ink-soft">Subís el comprobante y lo revisamos</span>
                        </span>
                    </button>
                </section>
            )}

            <section className="h-fit rounded-card border border-cream-200 bg-night-card p-6 md:sticky md:top-28">
                <h2 className="font-serif text-2xl text-ink">Entrega</h2>
                <address className="mt-3 text-sm not-italic leading-6 text-ink-soft">
                    <span className="block text-ink">
                        {order.orderAddress.nombre} {order.orderAddress.apellido}
                    </span>
                    {order.orderAddress.direccion}
                    <br />
                    {order.orderAddress.codigoPostal} {order.orderAddress.ciudad}, {provincia}
                    <br />
                    {order.orderAddress.telefono}
                </address>

                <div className="my-6 h-px bg-cream-200" />

                <h2 className="mb-5 font-serif text-2xl text-ink">Resumen</h2>
                <OrderTotals
                    count={order.itemsInOrder}
                    subTotal={order.subTotal}
                    tax={order.tax}
                    total={order.total}
                    couponCode={order.couponCode}
                    discountPercent={order.discountPercent}
                />

                <div className="mt-6">
                    {!order.controlled ? (
                        <p className="rounded-lg border border-cream-200 bg-cream-100 p-4 text-sm leading-6 text-ink-soft">
                            Estamos revisando tu pedido. Cuando lo habilitemos vas a poder pagarlo desde esta página.
                        </p>
                    ) : !order.paid ? (
                        (medioDePago == "" && !pagar && (
                            <button
                                type="button"
                                onClick={habilitarSeccionPagar}
                                className="min-h-12 w-full rounded-full bg-amber-400 px-8 font-medium text-[color:var(--button-on-amber)] transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                            >
                                Pagar
                            </button>
                        )) ||
                        (medioDePago == "MP" && <MercadoPago preferenceId={preferenceId} />) ||
                        (medioDePago == "TF" && <Transferencia orderId={order.id} />)
                    ) : (
                        <OrderStatus paid={order.paid} />
                    )}
                </div>
            </section>
        </div>
    );
}
