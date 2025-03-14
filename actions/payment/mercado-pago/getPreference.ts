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

export const getPreference = async (orderItems: OrderItemPref[]) => {

    const res = await fetch("http://localhost:3000/api/payment/mp/preference", {
        method: "POST",
        headers:{
            "Content-Type": "application/json",
        },
        body:JSON.stringify(orderItems)
    });

    const data = await res.json();
    return data.preferenceId;
};
