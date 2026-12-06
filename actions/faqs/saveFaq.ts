"use server";

import type { Faq, FaqInput } from "@/types/faq";
import { adminFaqRequest } from "./adminFaqRequest";

/** Crea la pregunta, o la actualiza si viene `id`. */
export const saveFaq = async (faq: FaqInput, id?: number) =>
    adminFaqRequest<Faq>(
        id ? `/${id}` : "/",
        { method: id ? "PUT" : "POST", body: JSON.stringify(faq) },
        "No se pudo guardar la pregunta."
    );
