"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { QuantityStepper } from "../ui/QuantityStepper";
import { Spinner } from "../ui/Spinner";

import { useCart } from "@/services/stores/cart";
import Link from "next/link";

const colorNames: Record<string, string> = {
    white: "Blanco",
    red: "Rojo",
    blue: "Azul",
    black: "Negro",
    green: "Verde",
    yellow: "Amarillo",
    purple: "Violeta",
    pink: "Rosa",
    orange: "Naranja",
};

export default function ProductsInCart() {
    const productsInCart = useCart((state) => state.cart);
    const removeProduct = useCart((state) => state.removeFromCart);
    const updateQuantProd = useCart((state) => state.updateProductQuantity);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
    }, []);

    if (loading) {
        return (
            <div className="grid place-content-center py-10 text-ink-soft" role="status">
                <Spinner className="text-amber-500" />
                <span className="sr-only">Cargando carrito</span>
            </div>
        );
    }

    return (
        <ul className="flex flex-col gap-4">
            {productsInCart.map((product, index) => (
                <li
                    key={`${product.id}-${product.color}-${product.fragrance}-${index}`}
                    className="flex gap-4 rounded-card border border-cream-200 bg-night-card p-3 shadow-soft"
                >
                    <Link className="shrink-0 rounded-lg" href={"/producto/" + product.slug} aria-label={`Ver ${product.name}`}>
                        <Image
                            src={product.images[0]}
                            width={1000}
                            height={1000}
                            alt={product.name}
                            className="rounded-lg w-[100px] h-[100px] object-cover"
                        />
                    </Link>
                    <div className="w-full flex flex-col gap-1">
                        <Link href={"/producto/" + product.slug} className="font-semibold text-ink hover:text-amber-300">
                            {product.name}
                        </Link>
                        <div className="flex items-center gap-2 text-sm text-ink-soft">
                            <span
                                className="inline-block h-5 w-5 rounded-full border border-cream-300"
                                style={{ backgroundColor: product.color }}
                                role="img"
                                aria-label={`Color ${colorNames[product.color] ?? product.color}`}
                            ></span>
                            <span>{product.fragrance}</span>
                        </div>

                        <p className="font-bold text-terracotta-600">$ {product.price}</p>
                        <QuantityStepper quantity={product.quantity} onChange={(quantity) => updateQuantProd(product, quantity)} />

                        <button
                            type="button"
                            onClick={() => removeProduct(product)}
                            aria-label={`Eliminar ${product.name} del carrito`}
                            className="mt-1 w-fit text-sm font-semibold text-terracotta-600 underline hover:text-terracotta-700"
                        >
                            Remover
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}
