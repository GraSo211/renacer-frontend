"use client";
import React, { useMemo } from "react";

import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";

// Se inicializa una sola vez, antes de que el Wallet se monte.
if (typeof window !== "undefined") {
    initMercadoPago(process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY!, { locale: "es-AR" });
}

interface Props {
    preferenceId: string;
}

export default function MercadoPago({ preferenceId }: Props) {
    // Objeto estable: si cambia en cada render, el Wallet se vuelve a montar.
    const initialization = useMemo(() => ({ preferenceId }), [preferenceId]);
    return <Wallet initialization={initialization} />;
}
