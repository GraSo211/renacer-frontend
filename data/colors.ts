/** Colores de cera que se ofrecen al agregar una vela al carrito. `value` se guarda en el carrito y en el pedido. */
export const COLORS = [
    { value: "white", label: "Blanco" },
    { value: "red", label: "Rojo" },
    { value: "blue", label: "Azul" },
    { value: "black", label: "Negro" },
    { value: "green", label: "Verde" },
    { value: "yellow", label: "Amarillo" },
    { value: "purple", label: "Violeta" },
    { value: "pink", label: "Rosa" },
    { value: "orange", label: "Naranja" },
];

export const colorName = (value: string) => COLORS.find((c) => c.value === value)?.label ?? value;

/** El carrito guarda "Ninguno" cuando no se elige aroma. */
export const aromaName = (aroma: string) => (!aroma || aroma === "Ninguno" ? "Sin aroma" : aroma);
