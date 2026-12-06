/**
 * Cálculo del pedido con los precios vigentes del backend.
 * Si el precio que vio el cliente (el del carrito) no coincide con el que se cobraría,
 * el pedido no se crea: así nunca se muestra un precio y se cobra otro.
 */

export const TAX_RATE = 0.15;

export interface OrderLine {
    productId: string;
    quantity: number;
    /** Precio unitario que el cliente vio en el carrito. */
    price: number;
}

export interface PricedProduct {
    id: string;
    name: string;
    finalPrice: number;
}

export type OrderPricing =
    | { ok: true; subTotal: number; tax: number; total: number; unitPrices: Record<string, number> }
    | { ok: false; message: string; prices?: Record<string, number> };

export function priceOrder(lines: OrderLine[], products: PricedProduct[]): OrderPricing {
    const unitPrices: Record<string, number> = {};
    const changed: string[] = [];

    for (const line of lines) {
        const product = products.find((p) => p.id === line.productId);
        if (!product) return { ok: false, message: "Uno de los productos ya no está disponible. Revisá tu carrito." };
        if (typeof product.finalPrice !== "number") return { ok: false, message: "No pudimos confirmar los precios. Probá de nuevo en unos minutos." };
        unitPrices[product.id] = product.finalPrice;
        if (product.finalPrice !== line.price && !changed.includes(product.name)) changed.push(product.name);
    }

    if (changed.length > 0) {
        const who = changed.length === 1 ? `El precio de ${changed[0]} cambió` : `Los precios de ${changed.join(", ")} cambiaron`;
        return { ok: false, message: `${who}. Revisá el total antes de confirmar.`, prices: unitPrices };
    }

    const subTotal = lines.reduce((sum, line) => sum + unitPrices[line.productId] * line.quantity, 0);
    const tax = subTotal * TAX_RATE;
    return { ok: true, subTotal, tax, total: subTotal + tax, unitPrices };
}
