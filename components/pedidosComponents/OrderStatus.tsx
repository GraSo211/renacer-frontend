import clsx from "clsx";
import React from "react";
import { IoCardOutline } from "react-icons/io5";

interface Props{
    paid:boolean;
}

export default function OrderStatus({paid}:Props) {
    return (
        <div
            className={clsx("flex items-center rounded-lg py-2 px-3.5 text-xs font-bold text-white mb-5", {
                "bg-red-500": !paid,
                "bg-green-500": paid,
            })}
        >
            <IoCardOutline size={30}></IoCardOutline>
            <span className="mx-2">{paid ? "Pagada" : "Pendiente De Pago"}</span>
            
        </div>
    );
}
