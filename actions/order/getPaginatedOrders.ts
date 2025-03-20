"use server";

export const getPaginatedOrders = async (size: number, page: number) => {
    try {
        const response = await fetch(`http://localhost:3000/api/orders/paginated?size=${size}&page=${page}`);

        const orders = await response.json();
        console.log(orders)
        return {
            ok: true,
            orders
        };

    } catch (error) {
        console.error(error)
        return {
            ok: false
        }
    }
};