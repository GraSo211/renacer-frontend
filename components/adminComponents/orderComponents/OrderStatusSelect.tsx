"use client";

import { useTransition } from "react";
import { updateOrderStatus } from "@/actions/order/updateOrderStatus";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import { ORDER_STATUS_LABEL, type OrderStatus } from "@/types/order";

export default function OrderStatusSelect({ orderId, status }: { orderId: string; status: OrderStatus }) {
    const toast = useToast();
    const [pending, startTransition] = useTransition();

    return (
        <Select
            value={status}
            disabled={pending}
            aria-label="Estado de envío del pedido"
            className="w-48"
            onChange={(e) => {
                const next = e.target.value as OrderStatus;
                startTransition(async () => {
                    const res = await updateOrderStatus(orderId, next);
                    if (res.ok) toast("success", `Pedido marcado como «${ORDER_STATUS_LABEL[next]}».`);
                    else toast("error", res.message ?? "No se pudo cambiar el estado.");
                });
            }}
        >
            {(Object.keys(ORDER_STATUS_LABEL) as OrderStatus[]).map((s) => (
                <option key={s} value={s}>
                    {ORDER_STATUS_LABEL[s]}
                </option>
            ))}
        </Select>
    );
}
