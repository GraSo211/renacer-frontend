"use server";

import type { ReviewPage } from "@/types/review";

export const getProductReviews = async (productId: string, page = 0, size = 10) => {
    try {
        const res = await fetch(
            `${process.env.BACKEND_URL}/api/reviews/product/${productId}?page=${page}&size=${size}&sort=createdAt,desc`
        );
        if (!res.ok) return { ok: false as const };
        const reviews: ReviewPage = await res.json();
        return { ok: true as const, reviews };
    } catch (e) {
        console.error(e);
        return { ok: false as const };
    }
};
