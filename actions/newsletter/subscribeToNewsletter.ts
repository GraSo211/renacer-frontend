"use server";

const API_KEY = process.env.MAILCHIMP_API_KEY;
const LIST_ID = process.env.MAILCHIMP_LIST_ID;

export async function subscribeToNewsletter(email: string) {
    if (!API_KEY || !LIST_ID) {
        return { ok: false, message: "Newsletter no configurado." };
    }

    const datacenter = API_KEY.split("-").pop();
    const url = `https://${datacenter}.api.mailchimp.com/3.0/lists/${LIST_ID}/members`;
    const auth = Buffer.from(`anystring:${API_KEY}`).toString("base64");

    try {
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${auth}`,
            },
            body: JSON.stringify({
                email_address: email,
                status: "pending", // doble opt-in: se envía correo de confirmación
            }),
        });

        if (res.status === 200) {
            return { ok: true, message: "¡Gracias por suscribirte! Revisá tu correo para confirmar." };
        }

        const data = await res.json().catch(() => null);

        // Ya suscrito → tratar como éxito
        if (res.status === 400 && data?.title === "Member Exists") {
            return { ok: true, message: "Ya estás suscrito a nuestro newsletter." };
        }

        return { ok: false, message: "No se pudo completar la suscripción. Intentalo de nuevo." };
    } catch {
        return { ok: false, message: "No se pudo completar la suscripción. Intentalo de nuevo." };
    }
}
