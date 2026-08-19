"use client";
import { uploadProofOfPayment } from "@/actions/payment/transferencia/uploadProofOfPayment";
import DragAndDrop from "@/components/utilComponents/DragAndDrop";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FileWithPath } from "react-dropzone";

interface Props {
    orderId: string;
}

export default function Transferencia({ orderId }: Props) {
    const [comprobante, setComprobante] = useState<null | readonly FileWithPath[]>(null);
    const [subido, setSubido] = useState<boolean | "nada subido">("nada subido");
    const router = useRouter();
    const subirComprobante = async () => {
        if (!comprobante) return;

        const formData = new FormData();
        formData.append("comprobante", comprobante[0]);
        formData.append("orderId", orderId);

        const res = await uploadProofOfPayment(formData);
        if (res.ok === false) {
            setSubido(false);
        } else {
            setSubido(true);
            router.replace("/pedidos");
        }
    };
    return (
        <div className="p-4 bg-white rounded-card shadow-soft border border-cream-200 mb-3">
            <h2 className="text-lg font-semibold text-brown-800 mb-3">Instrucciones de Pago</h2>

            <div className="text-ink-soft text-base leading-relaxed">
                <p className="mb-2">Realizar transferencia bancaria a:</p>
                <ul className="mb-3 space-y-1 pl-4 border-l-4 border-amber-400 text-ink">
                    <li>
                        <strong>Alias:</strong> AAAAAAAAAAAAAAAAAAAAAAA
                    </li>
                    <li>
                        <strong>CBU:</strong> NNNNNNNNNNNNNNNNNNNNNNN
                    </li>
                </ul>

                <p className="mb-3">Cargar el comprobante de transferencia en el espacio habilitado a continuación.</p>

                <p className="mb-3">
                    Una vez enviado el comprobante, el pedido se procesará dentro de las <strong>72 horas hábiles</strong>.
                </p>

                <p className="text-sm text-ink-soft/80 italic">
                    * El pedido continuará figurando como <span className="font-semibold">&quot;No Pagado&quot;</span> hasta que el comprobante sea supervisado.
                </p>
            </div>

            <div className="mt-4 p-3 bg-cream-100 rounded-lg border border-cream-300">
                <p className="text-sm text-ink font-medium mb-1">📄 Adjuntar comprobante</p>
                <p className="text-xs text-ink-soft">
                    Máximo 1 archivo en formato <span className="font-semibold">PDF</span>
                </p>
                <p className="text-xs text-ink-soft">
                    Tamaño máximo permitido: <span className="font-semibold">5 MB</span>
                </p>
                <div className="mt-2">
                    <DragAndDrop options={{ accept: { "application/pdf": [] }, maxFiles: 1, maxSize: 5242880 }} setFiles={setComprobante} />
                    <button
                        onClick={subirComprobante}
                        className="w-full mt-2 justify-center p-3 bg-sage-600 text-white font-bold rounded-full cursor-pointer hover:bg-sage-700 transition-colors"
                    >
                        Subir Comprobante
                    </button>
                </div>
                <div className="text-sage-700">{subido === true ? "Comprobante subido correctamente" : ""}</div>
                <div className="text-terracotta-600">{subido === false ? "Error al subir el comprobante." : ""}</div>
            </div>
        </div>
    );
}
