"use server";

import { adminFaqRequest } from "./adminFaqRequest";

export const deleteFaq = async (id: number) =>
    adminFaqRequest<undefined>(`/${id}`, { method: "DELETE" }, "No se pudo borrar la pregunta.");
