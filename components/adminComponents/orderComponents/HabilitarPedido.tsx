"use client";

import { useTransition } from "react";
import { updateOrderControlled } from "@/actions/order/updateOrderControlled";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";

interface Props {
    idPedido: string;
    estado: boolean;
}

export default function HabilitarPedido({ idPedido, estado }: Props) {
    const toast = useToast();
    const [pending, startTransition] = useTransition();

    const actualizarAprobacionOrden = (value: string) => {
        const controlled = value === "true";
        startTransition(async () => {
            const res = await updateOrderControlled(idPedido, controlled);
            if (res.ok) toast("success", controlled ? "Pedido aprobado." : "Aprobación quitada.");
            else toast("error", res.message ?? "No se pudo actualizar el pedido.");
        });
    };

    return (
        <Select
            value={`${estado}`}
            disabled={pending}
            aria-label="Aprobación del pedido"
            className="w-44"
            onChange={(e) => actualizarAprobacionOrden(e.target.value)}
        >
            <option value="false">No aprobada</option>
            <option value="true">Aprobada</option>
        </Select>
    );
}
