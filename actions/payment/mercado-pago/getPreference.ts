"use server";

import { auth } from "@/auth.config";

type PreferenceResult = { ok: true; preferenceId: string } | { ok: false; message: string };

/** Pide al backend la preferencia de pago del pedido; los ítems y precios salen del pedido guardado. */
export const getPreference = async (orderId: string): Promise<PreferenceResult> => {
    const session = await auth();
    if (!session?.user) return { ok: false, message: "Debe iniciar sesión para pagar." };

    try {
        const res = await fetch(`${process.env.BACKEND_URL}/api/payment/mp/preference/${orderId}`, {
            method: "POST",
            headers: { Authorization: `Bearer ${session.user.jwt}` },
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.preferenceId) {
            return { ok: false, message: data.error ?? "No se pudo iniciar el pago con Mercado Pago." };
        }
        return { ok: true, preferenceId: data.preferenceId };
    } catch {
        return { ok: false, message: "No se pudo iniciar el pago con Mercado Pago." };
    }
};
