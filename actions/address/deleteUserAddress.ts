"use server";

import { auth } from "@/auth.config";

export const deleteUserAddress = async () => {
    const session = await auth();
    if (!session?.user) return { ok: false, message: "Debe estar autenticado." };

    const res = await fetch(`${process.env.BACKEND_URL}/api/address/user/${session.user.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session.user.jwt}` },
    });
    return {
        ok: res.ok,
    };
};
