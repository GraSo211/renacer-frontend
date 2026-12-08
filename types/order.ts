export type OrderStatus = "RECEIVED" | "PREPARING" | "SHIPPED" | "DELIVERED";

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
    RECEIVED: "Recibido",
    PREPARING: "En preparación",
    SHIPPED: "Enviado",
    DELIVERED: "Entregado",
};

export interface AdminOrder {
    status?: OrderStatus;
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
