"use server";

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

    const res = await fetch(`${process.env.BACKEND_URL}/api/payment/mp/preference/${orderId}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(orderItems),
    });

    const data = await res.json();
    return data.preferenceId;
};
