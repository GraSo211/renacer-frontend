"use client";
import React, { useState } from "react";
import { MdAddShoppingCart } from "react-icons/md";
import { useCart } from "@/services/stores/cart";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";

type ProductCart = {
    id: string;
    slug: string;
    name: string;
    images: string[];
    price: number;
    quantity: number;
    color: string;
    fragrance: string;
};

interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    images: string[];
    slug: string;
}

interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

interface Props {
    product: Product;
    aromas: Aroma[];
}

const colores = [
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

export default function AddToCart({ product, aromas }: Props) {
    const [colorSeleccionado, setColorSeleccionado] = useState("white");
    const [aromaSeleccionado, setAromaSeleccionado] = useState("Ninguno");
    const [cantproducts, setCantproducts] = useState(1);
    const [added, setAdded] = useState(false);

    const addToCart = useCart((cart) => cart.addToCart);

    const addProductToCart = (producto: Product) => {
        const productCart: ProductCart = { ...producto, quantity: cantproducts, fragrance: aromaSeleccionado, color: colorSeleccionado };
        addToCart(productCart);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="flex flex-col gap-4">
            {/* Selector Color */}
            <div>
                <Label htmlFor="color-select" required>
                    Color
                </Label>
                <div className="flex items-center gap-3">
                    <select
                        id="color-select"
                        value={colorSeleccionado}
                        onChange={(e) => setColorSeleccionado(e.currentTarget.value)}
                        className="w-full cursor-pointer rounded-lg border border-cream-300 bg-cream-50 px-4 py-3 text-ink focus-visible:outline-3 focus-visible:outline-amber-400"
                    >
                        {colores.map((c) => (
                            <option key={c.value} value={c.value}>
                                {c.label}
                            </option>
                        ))}
                    </select>
                    <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 rounded-full border-2 border-cream-300 shadow-inner"
                        style={{ backgroundColor: colorSeleccionado }}
                    ></span>
                </div>
            </div>

            {/* Selector Aroma */}
            <div>
                <Label htmlFor="aroma-select" required>
                    Aroma
                </Label>
                <select
                    id="aroma-select"
                    value={aromaSeleccionado}
                    onChange={(e) => setAromaSeleccionado(e.currentTarget.value)}
                    className="w-full cursor-pointer rounded-lg border border-cream-300 bg-cream-50 px-4 py-3 text-ink focus-visible:outline-3 focus-visible:outline-amber-400"
                >
                    <option value={"Ninguno"}>Sin Aroma</option>
                    {aromas?.map((aroma: Aroma) => (
                        <option key={aroma.id} value={aroma.name}>
                            {aroma.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Selector Cantidad */}
            <div>
                <Label>Cantidad</Label>
                <QuantityStepper quantity={cantproducts} onChange={setCantproducts} />
            </div>

            {/* Agregar al Carrito */}
            <Button
                type="button"
                onClick={() => addProductToCart(product)}
                size="lg"
                className="w-full"
                aria-live="polite"
            >
                <MdAddShoppingCart size={24} aria-hidden="true" />
                {added ? "¡Agregado al carrito!" : "Agregar al Carrito"}
            </Button>
        </div>
    );
}
