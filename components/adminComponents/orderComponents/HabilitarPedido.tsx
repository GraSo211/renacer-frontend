"use client";



import { updateOrderControlled } from "@/actions/order/updateOrderControlled";
import React from "react";
interface Props {
    idPedido: string;
    estado: boolean;
}

export default function HabilitarPedido({ idPedido, estado }: Props) {
    const actualizarAprobacionOrden = async (e:"true"| "false")=>{
        const controlled = e=== "true"? true :false;
        console.log(controlled);
        updateOrderControlled(idPedido,controlled);
    }

    return (
        <select
            value={`${estado}`}
            className="text-sm text-ink w-full p-2"
            onChange={
                e=>actualizarAprobacionOrden(e.target.value as "true"| "false")
            }
        >
            <option value={"false"}>No aprobada</option>
            <option value={"true"}>Aprobada</option>
        </select>
    );
}
