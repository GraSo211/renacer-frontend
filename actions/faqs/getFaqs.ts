"use server";

import type { Faq } from "@/types/faq";

export const getFaqs = async (): Promise<{ ok: true; faqs: Faq[] } | { ok: false; faqs: [] }> => {
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/faqs/`);
        if (!response.ok) return { ok: false, faqs: [] };
        const faqs: Faq[] = await response.json();
        return { ok: true, faqs };
    } catch (e) {
        console.error(e);
        return { ok: false, faqs: [] };
    }
};
