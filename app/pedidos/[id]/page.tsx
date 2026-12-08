import { PageHeading } from "@/components/ui/PageHeading";
import React from "react";

import type { Metadata } from "next";
import { getOrderById } from "@/actions/order/getOrderById";
import { redirect } from "next/navigation";
import { getOrderProofs } from "@/actions/order/getOrderProofs";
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

    const proofs = await getOrderProofs(id);

    return (
        <div className="flex justify-center items-start px-6 sm:px-10">
            <div className="flex flex-col w-full max-w-[1000px]">
                <PageHeading eyebrow="Mi cuenta" title={<>Pedido #{id.split("-", 1)}</>} className="mt-8" />

                <DataPedido order={order} />

                {proofs.length > 0 && (
                    <section aria-labelledby="comprobantes" className="mt-6 rounded-card border border-cream-200 bg-night-card p-5">
                        <h2 id="comprobantes" className="mb-3 text-lg font-semibold text-ink">Comprobantes de pago</h2>
                        <ul className="flex flex-wrap gap-3">
                            {proofs.map((proof, i) => (
                                <li key={proof.id}>
                                    <a href={proof.comprobante} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 hover:underline">
                                        Comprobante {i + 1}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    );
}
