"use server";

import { auth } from "@/auth.config";

export const getAddress = async () => {
    const session = await auth();
    if (!session?.user) return { ok: false };

    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/address/user/${session.user.id}`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!response.ok) return { ok: false };

        const existentAddress = await response.json();

        return {
            ok: true,
            data: existentAddress,
        };
    } catch (error) {
        console.error(error);
        return {
            ok: false,
        };
    }
};
