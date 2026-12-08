/** Precio unitario con el descuento aplicado, redondeado a centavos como hace el backend. */
export const discountedUnitPrice = (price: number, percent: number) =>
    percent > 0 ? Math.round(price * (100 - percent) + Number.EPSILON) / 100 : price;
