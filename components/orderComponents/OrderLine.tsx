import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { aromaName, colorName } from "@/data/colors";
import { formatPrice } from "@/services/formatPrice";

interface Props {
    name: string;
    image: string;
    /** Si se pasa, la foto y el nombre llevan a la ficha del producto. */
    href?: string;
    color?: string;
    aroma?: string;
    price: number;
    quantity: number;
    /** Controles de la fila (cantidad, quitar). Sin ellos se muestra "× cantidad". */
    children?: ReactNode;
}

/** Fila de producto en carrito, checkout y detalle de pedido. */
export function OrderLine({ name, image, href, color, aroma, price, quantity, children }: Props) {
    const photo = <Image src={image} width={192} height={192} alt={name} className="size-24 rounded-lg object-cover" />;

    return (
        <li className="flex gap-4 rounded-card border border-cream-200 bg-night-card p-3">
            {href ? (
                <Link href={href} className="shrink-0 rounded-lg" aria-label={`Ver ${name}`} tabIndex={-1}>
                    {photo}
                </Link>
            ) : (
                <span className="shrink-0">{photo}</span>
            )}

            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-baseline justify-between gap-3">
                    {href ? (
                        <Link href={href} className="font-medium text-ink transition-colors hover:text-amber-300">
                            {name}
                        </Link>
                    ) : (
                        <p className="font-medium text-ink">{name}</p>
                    )}
                    <p className="shrink-0 font-medium tabular-nums text-ink">{formatPrice(price * quantity)}</p>
                </div>

                {(color || aroma !== undefined) && (
                    <p className="flex items-center gap-2 text-sm text-ink-soft">
                        {color && (
                            <>
                                <span aria-hidden="true" className="size-3 shrink-0 rounded-full border border-cream-300" style={{ backgroundColor: color }} />
                                {colorName(color)}
                            </>
                        )}
                        {color && aroma !== undefined && <span aria-hidden="true">·</span>}
                        {aroma !== undefined && aromaName(aroma)}
                    </p>
                )}

                {children ? (
                    <div className="mt-auto flex items-center justify-between gap-3 pt-2">{children}</div>
                ) : (
                    <p className="text-sm tabular-nums text-ink-soft">
                        {formatPrice(price)} × {quantity}
                    </p>
                )}
            </div>
        </li>
    );
}
