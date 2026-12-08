"use server";

import { auth } from "@/auth.config";
import type { CouponValidation } from "@/types/coupon";

export const validateCoupon = async (code: string): Promise<{ ok: true; coupon: CouponValidation } | { ok: false; message: string }> => {
    const session = await auth();
    if (!session?.user) return { ok: false, message: "Iniciá sesión para usar un cupón." };

    const clean = code.trim();
    if (!clean) return { ok: false, message: "Ingresá un código." };

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/coupons/validate/${encodeURIComponent(clean)}`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
            cache: "no-store",
        });
        if (res.status === 400) return { ok: false, message: "El cupón no existe o ya no está vigente." };
        if (!res.ok) return { ok: false, message: "No pudimos comprobar el cupón. Probá de nuevo." };
        return { ok: true, coupon: await res.json() };
    } catch (error) {
        console.error(error);
        return { ok: false, message: "No pudimos comprobar el cupón. Probá de nuevo." };
    }
};
