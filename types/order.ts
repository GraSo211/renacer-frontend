export interface AdminOrder {
    id: string;
    subTotal: number;
    tax: number;
    total: number;
    itemsInOrder: number;
    created_at: string;
    updated_at: string;
    paid: boolean;
    controlled: boolean;
    user?: { id: string };
    orderAddress?: {
        nombre: string;
        apellido: string;
        telefono?: string;
        direccion?: string;
        ciudad?: string;
        provincia?: string;
    } | null;
}

/** Un pedido cuenta como cobrado si pagó por Mercado Pago o un admin aprobó la transferencia. */
export const isSettled = (order: Pick<AdminOrder, "paid" | "controlled">) => order.paid || order.controlled;
