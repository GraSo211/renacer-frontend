import { formatPrice } from "@/services/formatPrice";

interface Props {
    count: number;
    subTotal: number;
    tax: number;
    total: number;
    /** Cupón aplicado: los precios de los productos ya lo incluyen. */
    couponCode?: string | null;
    discountPercent?: number | null;
}

/** Resumen de importes de un carrito o pedido. */
export function OrderTotals({ count, subTotal, tax, total, couponCode, discountPercent }: Props) {
    return (
        <dl className="grid grid-cols-[1fr_auto] gap-y-2 text-sm text-ink-soft tabular-nums">
            <dt>Productos</dt>
            <dd className="text-right text-ink">{count}</dd>

            <dt>Subtotal</dt>
            <dd className="text-right text-ink">{formatPrice(subTotal)}</dd>

            {couponCode && (
                <>
                    <dt>Cupón {couponCode}</dt>
                    <dd className="text-right text-sage-500">-{discountPercent}% en cada producto</dd>
                </>
            )}

            <dt>Impuestos</dt>
            <dd className="text-right text-ink">{formatPrice(tax)}</dd>

            <dt className="mt-2 border-t border-cream-200 pt-4 text-base font-medium text-ink">Total</dt>
            <dd className="mt-2 border-t border-cream-200 pt-4 text-right text-xl font-semibold text-amber-300">{formatPrice(total)}</dd>
        </dl>
    );
}
