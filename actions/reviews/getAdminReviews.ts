"use server";

import { auth } from "@/auth.config";
import type { AdminReviewPage } from "@/types/review";

export const getAdminReviews = async (
    size: number,
    page: number,
    filters: { rating?: string; q?: string } = {}
): Promise<{ ok: true; reviews: AdminReviewPage } | { ok: false }> => {
    const session = await auth();
    if (session?.user.role !== "ADMIN") return { ok: false };

    try {
        const params = new URLSearchParams({ size: String(size), page: String(page) });
        if (filters.rating) params.set("rating", filters.rating);
        if (filters.q) params.set("q", filters.q);

        const res = await fetch(`${process.env.BACKEND_URL}/api/reviews/admin?${params}`, {
            headers: { Authorization: `Bearer ${session.user.jwt}` },
            cache: "no-store",
        });
        if (!res.ok) return { ok: false };
        return { ok: true, reviews: await res.json() };
    } catch (error) {
        console.error(error);
        return { ok: false };
    }
};
