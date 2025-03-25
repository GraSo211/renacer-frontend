"use server";

export const getPaginatedOrders = async (size: number, page: number) => {
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/orders/paginated?size=${size}&page=${page}`);

        const orders = await response.json();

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