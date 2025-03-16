import DragAndDrop from "@/components/utilComponents/DragAndDrop";
import React from "react";

export default function Transferencia() {
    return (
        <div className="p-4 bg-white rounded-lg shadow-md border border-gray-200 mb-3">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Instrucciones de Pago</h2>

            <div className="text-gray-700 text-base leading-relaxed ">
                <p className="mb-2">Realizar transferencia bancaria a:</p>
                <ul className="mb-3 space-y-1 pl-4 border-l-4 border-blue-400 text-gray-800">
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

                <p className="text-sm text-gray-600 italic">
                    * El pedido continuará figurando como <span className="font-semibold">&quot;No Pagado&quot;</span> hasta que el comprobante sea supervisado.
                </p>
            </div>

            <div className="mt-4 p-3 bg-gray-100 rounded-md border border-gray-300">
                <p className="text-sm text-gray-700 font-medium mb-1">📄 Adjuntar comprobante</p>
                <p className="text-xs text-gray-500">
                    Máximo 1 archivo en formato <span className="font-semibold">PDF</span>
                </p>
                <p className="text-xs text-gray-500">
                    Tamaño máximo permitido: <span className="font-semibold">5 MB</span>
                </p>
                <div className="mt-2">
                    <DragAndDrop options={{ accept: { "application/pdf": [] }, maxFiles: 1, maxSize: 5242880 }} />
                </div>
            </div>
        </div>
    );
}
