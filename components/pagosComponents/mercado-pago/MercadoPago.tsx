"use client";
import React, { useEffect, useState } from "react";

import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";

import { getPreference } from "@/actions/payment/mercado-pago/getPreference";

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

interface Props {
    orderItems: OrderItem[];
}

export default function MercadoPago({ orderItems }: Props) {
    const items: OrderItemPref[] = orderItems.map((oItem) => {
        return {
            id: oItem.id,
            title: oItem.product.name,
            pictureUrl: oItem.product.images[0],
            description: oItem.product.description,
            quantity: oItem.quantity,
            unitPrice: oItem.price,
        };  
    });

    const [preferenceId, setPreferenceId] = useState<string>("");

    const createPreference = async () => {
        setPreferenceId(await getPreference(items));
    };

    useEffect(() => {
        initMercadoPago(process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY!, { locale: "es-AR" });
    }, []);

    return (
        <div>
            <button onClick={createPreference}>Pagar con Mercado Pago</button>
            {preferenceId !== "" && <Wallet initialization={{ preferenceId: preferenceId }} />}
        </div>
    );
}
