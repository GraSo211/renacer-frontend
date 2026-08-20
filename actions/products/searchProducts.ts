"use server";

export const searchProducts = async (q: string, page?: number, size?: number) => {
    try {
        const params = new URLSearchParams();

        if (q) params.set("q", q);
        if (page !== undefined) params.set("page", String(page));
        if (size !== undefined) params.set("size", String(size));

        const queryString = params.toString();
        const response = await fetch(
            `${process.env.BACKEND_URL}/api/products/search${queryString ? `?${queryString}` : ""}`
        );

        if (response.status === 404) {
            return {
                ok: false,
            };
        }

        const products = await response.json();

        return {
            ok: true,
            products,
        };
    } catch (error) {
        console.error(error);
        return {
            ok: false,
        };
    }
};
