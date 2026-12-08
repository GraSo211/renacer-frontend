"use server";

import { auth } from "@/auth.config";
import { revalidatePath } from "next/cache";

export const setCouponActive = async (id: string, active: boolean) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") return { ok: false, message: "Debe ser administrador." };

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/coupons/${id}/active/${active}`, {
            method: "PUT",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!res.ok) return { ok: false, message: "No se pudo cambiar el cupón." };
        revalidatePath("/admin/cupones");
        return { ok: true };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No se pudo cambiar el cupón." };
    }
};

export const deleteCoupon = async (id: string) => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") return { ok: false, message: "Debe ser administrador." };

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/coupons/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!res.ok) return { ok: false, message: "No se pudo borrar el cupón." };
        revalidatePath("/admin/cupones");
        return { ok: true };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No se pudo borrar el cupón." };
    }
};
