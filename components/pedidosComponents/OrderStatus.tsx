import clsx from "clsx";
import React from "react";

interface Props {
    paid: boolean;
    /** false mientras la tienda no habilitó el pago del pedido. */
    controlled?: boolean;
    className?: string;
}

/** Estado del pedido: un punto de color y el texto, sin pastilla. */
export default function OrderStatus({ paid, controlled = true, className }: Props) {
    const status = paid
        ? { label: "Pagado", dot: "bg-sage-500" }
        : !controlled
          ? { label: "En revisión", dot: "bg-ink-soft" }
          : { label: "Pendiente de pago", dot: "bg-amber-400" };

    return (
        <p className={clsx("inline-flex items-center gap-2 text-sm text-ink", className)}>
            <span aria-hidden="true" className={clsx("size-2 shrink-0 rounded-full", status.dot)} />
            {status.label}
        </p>
    );
}
