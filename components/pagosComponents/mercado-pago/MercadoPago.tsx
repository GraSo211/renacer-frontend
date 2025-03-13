"use client";
import React, { useEffect, useState } from "react";

import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";

import { getPreference } from "@/actions/payment/mercado-pago/getPreference";

export default  function MercadoPago() {
    const [preferenceId, setPreferenceId] = useState<string>(""); 


    const createPreference = async ()=>{ 
        setPreferenceId(await getPreference());
        
}


    useEffect(() => {
        initMercadoPago(process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY! , { locale: "es-AR" });
    }, []);

    return (
        <div>
            <button onClick={createPreference}>Pagar con Mercado Pago</button>
            {preferenceId !== "" && <Wallet initialization={{ preferenceId: preferenceId }} />}
        </div>
    );
}
