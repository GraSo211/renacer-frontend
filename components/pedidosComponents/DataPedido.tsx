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
    orderToSend: OrderItem[];
}

interface OrderItemPref {
    id: string;
    title: string;
    currencyId?: string;
    pictureUrl: string;
    description: string;
    categoryId?: string;
    quantity: number;
    unitPrice: number;
}

type MedioDePago = "" | "MP" | "TF";

export default function DataPedido({ order, orderToSend }: Props) {
    const [pagar, setPagar] = useState<boolean>(false);
    const [medioDePago, setMedioDePago] = useState<MedioDePago>("");
    const [preferenceId, setPreferenceId] = useState<string>("");

    const habilitarSeccionPagar = () => {
        setPagar(!pagar);
    };

    const pagarMercadoPago = async () => {
        const items: OrderItemPref[] = orderToSend.map((oItem) => {
            return {
                id: oItem.id,
                title: oItem.product.name,
                pictureUrl: oItem.product.images[0],
                description: oItem.product.description,
                quantity: oItem.quantity,
                unitPrice: oItem.price,
            };
        });

        setPreferenceId(await getPreference(items, order.id));
        setMedioDePago("MP");
    };

    const pagarTransferencia = () => {
        setMedioDePago("TF");
    };

    return (
        <div className="grid grid-col-1 sm:grid-cols-2 gap-10 md:w-[1000px]">
            {!pagar ? (
                /* Carrito */
                <section className="flex flex-col mt-5  ">
                    <OrderStatus paid={order.paid}></OrderStatus>

                    {/* Items */}
                    {order.orderItems.map((orderItem) => (
                        <div key={orderItem.id} className="flex mb-5 ">
                            <Image src={orderItem.product.images[0]} width={100} height={100} alt={orderItem.product.name} className="mr-5 rounded w-[100px] h-[100px] object-contain"></Image>
                            <div className="  w-full">
                                <p>{orderItem.product.name}</p>
                                <p>
                                    $ {orderItem.price} x {orderItem.quantity}
                                </p>
                                <p className="font-bold">Subtotal: $ {orderItem.price * orderItem.quantity}</p>
                            </div>
                        </div>
                    ))}
                </section>
            ) : (
                /*Metodos de Pago */
                <section className="flex flex-col mt-6 gap-5">
                    <div className="flex items-center rounded-lg py-2 px-3.5 text-xs font-bold bg-blue-500 text-white shadow-md">
                        <IoCardOutline size={28} />
                        <span className="ml-3">Métodos de Pago</span>
                    </div>

                    <div className="flex flex-col gap-4">
                        <button
                            onClick={pagarMercadoPago}
                            className="flex items-center justify-center gap-2 border cursor-pointer p-2.5 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-semibold border-blue-600 hover:border-blue-700 shadow-md transition duration-200"
                        >
                            <MercadoPagoLogo /> <p className="w-[40%] text-left">Mercado Pago</p>
                        </button>

                        <button
                            onClick={pagarTransferencia}
                            className="flex items-center justify-center gap-2 border cursor-pointer p-2.5 rounded-md bg-green-500 hover:bg-green-600 text-white font-semibold border-green-600 hover:border-green-700 shadow-md transition duration-200"
                        >
                            <RiBankFill size={26} /> <p className="w-[45%]">Transferencia Bancaria</p>
                        </button>
                    </div>
                </section>
            )}

            {/* Checkout and Address */}
            <section className="bg-white rounded-xl shadow-xl px-7 h-fit mb-5 ">
                <h2 className="text-2xl mb-2 font-bold ">Direccion de Entrega</h2>
                <div>
                    <p>{order.orderAddress.nombre + order.orderAddress.apellido}</p>
                    <p>{order.orderAddress.direccion}</p>
                    <p>{order.orderAddress.ciudad}</p>
                    <p>{order.orderAddress.provincia}</p>
                    <p>{order.orderAddress.pais}</p>
                    <p>{order.orderAddress.codigoPostal}</p>
                    <p>{order.orderAddress.telefono}</p>
                </div>
                <div className="w-full h-0.5 rounded bg-gray-200 my-5"></div>

                <h2 className="text-2xl mb-2 font-bold">Resumen de Pedido</h2>
                <div className="grid grid-cols-2 mb-3  ">
                    <span>Nro. Productos</span>
                    <span className="text-right">{order.itemsInOrder}</span>

                    <span>Subtotal</span>
                    <span className="text-right">$ {order.subTotal}</span>

                    <span>Impuestos</span>
                    <span className="text-right">$ {order.tax}</span>

                    <span className="mt-5 text-2xl">Total:</span>
                    <span className=" mt-5 text-2xl text-right">$ {order.total}</span>
                </div>
                <div className="w-full h-0.5 rounded bg-gray-200 my-3"></div>
                {!order.controlled ? (
                    <div className="font-semibold mb-2 py-3 text-red-500 bg-yellow-100 border-l-4 border-yellow-500 px-4">
                    Su Pedido se encuentra pendiente de habilitación, una vez se realice la misma se le permitirá pagar.
                </div>
                ) : !order.paid ? (
                    (medioDePago == "" && (
                        <button onClick={habilitarSeccionPagar} className="border mb-3 p-2 bg-blue-400 hover:bg-blue-500 text-white font-bold border-blue-500 hover:border-blue-600 w-full rounded-lg ">
                            Pagar
                        </button>
                    )) ||
                    (medioDePago == "MP" && <MercadoPago preferenceId={preferenceId}></MercadoPago>) ||
                    (medioDePago == "TF" && <Transferencia orderId={order.id}></Transferencia>)
                ) : (
                    <OrderStatus paid={order.paid}></OrderStatus>
                )}
            </section>
        </div>
    );
}
