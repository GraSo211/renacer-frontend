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
        <div className="flex flex-col gap-5 text-sm leading-6 text-ink-soft">
            <div>
                <h3 className="font-medium text-ink">Datos para transferir</h3>
                {/* TODO: completar con el alias y el CBU reales de la tienda */}
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-lg border border-cream-200 bg-cream-100 p-4">
                    <dt>Alias</dt>
                    <dd className="font-mono text-ink">AAAAAAAAAAAAAAAAAAAAAAA</dd>
                    <dt>CBU</dt>
                    <dd className="font-mono text-ink">NNNNNNNNNNNNNNNNNNNNNNN</dd>
                </dl>
            </div>

            <p>
                Después de transferir, subí el comprobante acá. Procesamos el pedido dentro de las <span className="text-ink">72 horas hábiles</span>. Hasta que
                revisemos el comprobante, el pedido va a figurar como pendiente de pago.
            </p>

            <div>
                <h3 className="font-medium text-ink">Comprobante</h3>
                <p className="mb-2 text-xs">Un archivo PDF de hasta 5 MB</p>
                <DragAndDrop options={{ accept: { "application/pdf": [] }, maxFiles: 1, maxSize: 5242880 }} setFiles={setComprobante} />
                <button
                    type="button"
                    onClick={subirComprobante}
                    disabled={!comprobante}
                    className="mt-3 min-h-12 w-full rounded-full bg-amber-400 px-8 font-medium text-[color:var(--button-on-amber)] transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    Enviar comprobante
                </button>
                <p role="status" className="mt-2 text-sm">
                    {subido === true && <span className="text-sage-500">Recibimos tu comprobante</span>}
                    {subido === false && <span className="text-terracotta-400">No se pudo subir el comprobante. Probá de nuevo.</span>}
                </p>
            </div>
        </div>
    );
}
