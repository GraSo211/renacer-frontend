"use server";

import type { Faq } from "@/types/faq";
import { adminFaqRequest } from "./adminFaqRequest";

/** Guarda el orden completo: los ids de todas las preguntas, de la primera a la última. */
export const reorderFaqs = async (ids: number[]) =>
    adminFaqRequest<Faq[]>("/order", { method: "PUT", body: JSON.stringify({ ids }) }, "No se pudo guardar el orden.");
