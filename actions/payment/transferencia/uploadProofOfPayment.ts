"use server";

import { auth } from "@/auth.config";

export const uploadProofOfPayment = async (formdata: FormData) => {
    const session = await auth();
    if (!session?.user) return { ok: false };

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/orders/comprobante`, {
            method: "POST",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
            body: formdata,
        });
        if (!res.ok) return { ok: false };
        const data = await res.json();
        return data;
    } catch {
        console.log("An error has ocurred.");
        return { ok: false };
    }
};
