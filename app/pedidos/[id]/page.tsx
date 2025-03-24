import React from "react";

import type { Metadata } from "next";
import { getOrderById } from "@/actions/order/getOrderById";
import { redirect } from "next/navigation";
import DataPedido from "../../../components/pedidosComponents/DataPedido";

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
    user: User;
    orderItems: OrderItem[];
    orderAddress: OrderAddress;
    paid: boolean;
    ok?: boolean;
    controlled:boolean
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
    params: Promise<{ id: string }>;
}

export default async function Page({ params }: Props) {
    const { id }: { id: string } = await params;

    const order: Order = await getOrderById(id);
    if (!order.ok) {
        redirect("/");
    }

    const taxItem: OrderItem = {
        id: "tax",
        quantity: 1,
        price: order.tax,
        color: "",
        aroma: "",
        product: {
            id: "tax",
            name: "tax",
            description: "All taxes.",
            category: "",
            images: [""],
            price: order.tax,
            slug: "taxes",
        },
    };
    const orderToSend: OrderItem[] = [...order.orderItems];
    orderToSend.push(taxItem);

    return (
        <div className="flex justify-center items-center  px-10 sm:px-0">
            <div className="flex flex-col  ">
                <h1 className={`font-bold text-2xl  2xl:text-4xl mt-2`}>Pedido #{id.split("-", 1)}</h1>

                <DataPedido order={order} orderToSend={orderToSend}></DataPedido>
            </div>
        </div>
    );
}
