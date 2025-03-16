"use client";
import React, { useEffect } from "react";

import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";




interface Props {
    preferenceId: string;
}

export default function MercadoPago({ preferenceId }: Props) {

    

    

    useEffect(() => {
        initMercadoPago(process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY!, { locale: "es-AR" });
    }, []);

    return <Wallet initialization={{ preferenceId: preferenceId }} />;
}
