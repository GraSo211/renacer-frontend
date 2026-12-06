import { revalidatePath } from "next/cache";
import { auth } from "@/auth.config";

export type FaqActionResult<T = undefined> = { ok: true; data: T } | { ok: false; message: string };

/**
 * Llama al backend como administrador y, si sale bien, refresca la página
 * pública y la del panel.
 */
export async function adminFaqRequest<T>(path: string, init: RequestInit, errorMessage: string): Promise<FaqActionResult<T>> {
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        return { ok: false, message: "Debe ser usuario administrador." };
    }
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/faqs${path}`, {
            ...init,
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.user.jwt}` },
        });
        if (!response.ok) return { ok: false, message: errorMessage };
        const data = response.status === 204 ? undefined : await response.json();
        revalidatePath("/preguntas-frecuentes");
        revalidatePath("/admin/preguntas");
        return { ok: true, data: data as T };
    } catch (e) {
        console.error(e);
        return { ok: false, message: errorMessage };
    }
}
