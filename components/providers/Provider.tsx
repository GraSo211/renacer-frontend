"use client";

import { SessionProvider } from "next-auth/react";

interface Props{
    children: React.ReactNode
}

export const Provider =({children}:Props)=>{
    return(
        <SessionProvider refetchInterval={60} refetchOnWindowFocus>
            {children}
        </SessionProvider>
    );
}