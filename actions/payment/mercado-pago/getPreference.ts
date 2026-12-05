"use server";

import { auth } from "@/auth.config";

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

export const getPreference = async (orderItems: OrderItemPref[], orderId : string) => {
    const session = await auth();
    if (!session?.user) return undefined;

    const res = await fetch(`${process.env.BACKEND_URL}/api/payment/mp/preference/${orderId}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.user.jwt}`,
        },
        body: JSON.stringify(orderItems),
    });

    if (!res.ok) return undefined;
    const data = await res.json();
    return data.preferenceId;
};
