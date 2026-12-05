export const formatPrice = (price: number) =>
    `$ ${price.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`;
