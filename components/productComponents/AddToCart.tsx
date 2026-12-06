"use client";
import React, { useState } from "react";
import { MdAddShoppingCart } from "react-icons/md";
import { displayPrice } from "@/lib/productPromo";
import { useCart } from "@/services/stores/cart";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import type { Fragrance, Product } from "@/types/product";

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

interface Props {
    product: Product;
    aromas: Fragrance[];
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

    // Prefer the product's own fragrances; fall back to the passed aromas when the product has none.
    const productAromas: Fragrance[] =
        product.fragrances && product.fragrances.length > 0 ? product.fragrances : aromas;

    const addProductToCart = (producto: Product) => {
        // Se guarda el precio final (con oferta si está vigente): es el que se cobra.
        const productCart: ProductCart = { ...producto, price: displayPrice(producto), quantity: cantproducts, fragrance: aromaSeleccionado, color: colorSeleccionado };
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
                    <Select
                        id="color-select"
                        value={colorSeleccionado}
                        onChange={(e) => setColorSeleccionado(e.currentTarget.value)}
                    >
                        {colores.map((c) => (
                            <option key={c.value} value={c.value}>
                                {c.label}
                            </option>
                        ))}
                    </Select>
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
                <Select
                    id="aroma-select"
                    value={aromaSeleccionado}
                    onChange={(e) => setAromaSeleccionado(e.currentTarget.value)}
                >
                    <option value={"Ninguno"}>Sin Aroma</option>
                    {productAromas?.map((aroma: Fragrance) => (
                        <option key={aroma.id} value={aroma.name}>
                            {aroma.name}
                        </option>
                    ))}
                </Select>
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
