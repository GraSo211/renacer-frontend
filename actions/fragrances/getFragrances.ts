"use server";

export const getFragrances = async () => {
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/fragrances/`);

        const fragrances = await response.json();
        if (response.status === 404) {
            return {
                ok: false,
            };
        }

        return {
            ok: true,
            fragrances,
        };
    } catch (e) {
        console.log(e);
        return {
            ok: false,
        };
    }
};
