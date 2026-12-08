"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

interface Input {
    code: string;
    percent: number;
    expiresAt?: string | null;
    maxUses?: number | null;
}

export const createCoupon = async (input: Input) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser administrador." };
    }

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/coupons/`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.user.jwt}` },
            body: JSON.stringify(input),
        });
        if (!res.ok) {
            // 400: el backend explica qué dato está mal (código repetido, porcentaje fuera de rango, etc.).
            const body = res.status === 400 ? await res.json().catch(() => null) : null;
            return { ok: false, message: body?.message ?? "No se pudo crear el cupón." };
        }
        revalidatePath("/admin/cupones");
        return { ok: true };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No se pudo crear el cupón." };
    }
};
