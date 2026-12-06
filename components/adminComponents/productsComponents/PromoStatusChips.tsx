import { Badge } from "@/components/ui/Badge";
import { discountPercent, formatShortDate } from "@/lib/productPromo";
import type { Product } from "@/types/product";

/** Estado de novedad y oferta de un producto, para el listado del admin. */
export function PromoStatusChips({ product }: { product: Product }) {
    const chips: React.ReactNode[] = [];

    if (product.isNew) {
        chips.push(
            <Badge key="new" tone="amber">
                Nuevo{product.newUntil ? ` · hasta ${formatShortDate(product.newUntil)}` : ""}
            </Badge>
        );
    }

    switch (product.saleStatus) {
        case "ACTIVE": {
            const pct = discountPercent(product);
            chips.push(
                <Badge key="sale" tone="terracotta">
                    Oferta{pct > 0 ? ` -${pct}%` : ""}
                    {product.saleEndsAt ? ` · hasta ${formatShortDate(product.saleEndsAt)}` : ""}
                </Badge>
            );
            break;
        }
        case "SCHEDULED":
            chips.push(
                <Badge key="sale" tone="sage">
                    Oferta programada{product.saleStartsAt ? ` · ${formatShortDate(product.saleStartsAt)}` : ""}
                </Badge>
            );
            break;
        case "EXPIRED":
            chips.push(
                <Badge key="sale" tone="neutral">
                    Oferta vencida
                </Badge>
            );
            break;
    }

    if (chips.length === 0) return <span className="text-sm text-ink-soft/50">—</span>;
    return <div className="flex flex-col items-start gap-1.5">{chips}</div>;
}
