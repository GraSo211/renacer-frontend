"use server";

import { auth } from "@/auth.config";
import type { CouponPage } from "@/types/coupon";

export const getCoupons = async (size: number, page: number): Promise<{ ok: true; coupons: CouponPage } | { ok: false }> => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") return { ok: false };

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/coupons/?size=${size}&page=${page}`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
            cache: "no-store",
        });
        if (!res.ok) return { ok: false };
        return { ok: true, coupons: await res.json() };
    } catch (error) {
        console.error(error);
        return { ok: false };
    }
};
