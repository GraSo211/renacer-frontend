import clsx from "clsx";
import React from "react";
import { IoCardOutline } from "react-icons/io5";

interface Props {
    paid: boolean;
}

export default function OrderStatus({ paid }: Props) {
    return (
        <div
            className={clsx(
                "flex items-center rounded-full py-2 px-4 text-xs font-bold text-white mb-5 w-fit shadow-soft",
                paid ? "bg-sage-600" : "bg-terracotta-600"
            )}
        >
            <IoCardOutline size={24} aria-hidden="true" />
            <span className="mx-2">{paid ? "Pagada" : "Pendiente de Pago"}</span>
        </div>
    );
}
