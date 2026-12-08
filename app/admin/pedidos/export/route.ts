import { getAllOrders } from "@/actions/order/getAllOrders";
import { auth } from "@/auth.config";
import { isSettled } from "@/types/order";

// Escapa una celda CSV y neutraliza fórmulas (=, +, -, @) para que Excel no las ejecute.
const cell = (value: string | number | boolean | null | undefined) => {
    let text = String(value ?? "");
    if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
};

export async function GET() {
    const session = await auth();
    if (session?.user.role !== "ADMIN") return new Response("No autorizado", { status: 403 });

    const { ok, orders } = await getAllOrders();
    if (!ok) return new Response("No se pudieron cargar los pedidos", { status: 502 });

    const header = ["ID", "Fecha", "Cliente", "Teléfono", "Ciudad", "Provincia", "Artículos", "Subtotal", "Total", "Pagado", "Aprobado", "Cobrado"];
    const rows = orders.map((o) => [
        o.id,
        o.created_at,
        `${o.orderAddress?.nombre ?? ""} ${o.orderAddress?.apellido ?? ""}`.trim(),
        o.orderAddress?.telefono,
        o.orderAddress?.ciudad,
        o.orderAddress?.provincia,
        o.itemsInOrder,
        o.subTotal,
        o.total,
        o.paid ? "Sí" : "No",
        o.controlled ? "Sí" : "No",
        isSettled(o) ? "Sí" : "No",
    ]);

    // BOM para que Excel reconozca UTF-8.
    const csv = "﻿" + [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
    return new Response(csv, {
        headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition": `attachment; filename="pedidos-${new Date().toISOString().slice(0, 10)}.csv"`,
        },
    });
}
