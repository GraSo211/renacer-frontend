"use server";

export const getFeaturedProducts = async (page?: number, size?: number) => {
    try {
        const params = new URLSearchParams();

        if (page !== undefined) params.set("page", String(page));
        if (size !== undefined) params.set("size", String(size));

        const queryString = params.toString();
        const response = await fetch(
            `${process.env.BACKEND_URL}/api/products/featured${queryString ? `?${queryString}` : ""}`
        );

        // El backend puede responder un error sin cuerpo (p. ej. 403 ante un sort inválido): no intentar parsearlo.
        if (!response.ok) {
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
