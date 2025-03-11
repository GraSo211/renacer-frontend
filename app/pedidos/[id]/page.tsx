import React from "react";

import Image from "next/image";
import clsx from "clsx";
import { IoCardOutline } from "react-icons/io5";

import type { Metadata } from "next";
import { getOrderById } from "@/actions/order/getOrderById";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id }: { id: string } = await params;
    return { title: "Pedido: " + id.split("-", 1) };
}

interface Order {
    id: string;
    subTotal: number;
    tax: number;
    total: number;
    itemsInOrder: number;
    created_at: string; // ISO date string
    updated_at: string; // ISO date string
    user: any;
    orderItems: OrderItem[];
    orderAddress: OrderAddress;
    paid: boolean;
}

interface OrderItem {
    id: string;
    quantity: number;
    price: number;
    color: string;
    aroma: string;
    product:Product
}


interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    images: string[];
    price: number;
    slug: string;
    created_at: string;
    updated_at: string;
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
    params: Promise<{ id: string }>;
}

export default async function Page({ params }: Props) {
    const { id }: { id: string } = await params;

    const order:Order = await getOrderById(id);

    return (
        <div className="flex justify-center items-center  px-10 sm:px-0">
            <div className="flex flex-col  ">
                <h1 className={`font-bold text-2xl  2xl:text-4xl `}>Pedido #{id.split("-", 1)}</h1>
                <div className="grid grid-col-1 sm:grid-cols-2 gap-10 md:w-[1000px] ">
                    {/* Carrito */}
                    <section className="flex flex-col mt-5 ">
                        <div
                            className={clsx("flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5", {
                                "bg-red-500": !order.paid,
                                "bg-green-500": order.paid,
                            })}
                        >
                            <IoCardOutline size={30}></IoCardOutline>
                            <span className="mx-2">Pendiente De Pago</span>
                            <span className="mx-2">Pagada</span>
                        </div>

                        {/* Items */}
                        {order.orderItems.map((item) => (
                                <div key={item.id} className="flex mb-5 ">
                                 <Image src={""} width={100} height={100} alt={item.product.name} className="mr-5 rounded w-[100px] h-[100px] object-contain"></Image>
                                <div className="  w-full">
                                    <p>{item.product.name}</p>
                                    <p>$ {item.price} * 3</p>
                                </div> *
                            </div>
                        ))}
                    </section>

                    {/* Checkout and Address */}
                    <section className="bg-white rounded-xl shadow-xl p-7 h-fit">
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
                        <div className="grid grid-cols-2  ">
                            <span>Nro. Productos</span>
                            <span className="text-right">{order.itemsInOrder}</span>

                            <span>Subtotal</span>
                            <span className="text-right">$ {order.subTotal}</span>

                            <span>Impuestos</span>
                            <span className="text-right">$ {order.tax}</span>

                            <span className="mt-5 text-2xl">Total:</span>
                            <span className=" mt-5 text-2xl text-right">{order.total}</span>
                        </div>
                        <span></span>
                        <div className="mt-5 mb-2 w-full">
                            <div
                                className={clsx("flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5", {
                                    "bg-red-500": !order.paid,
                                    "bg-green-500": order.paid,
                                })}
                            >
                                <IoCardOutline size={30}></IoCardOutline>
                                <span className="mx-2">Pendiente De Pago</span>
                                <span className="mx-2">Pagada</span>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
