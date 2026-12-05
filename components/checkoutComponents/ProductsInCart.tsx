"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useCart } from "@/services/stores/cart";
import { useRouter } from "next/navigation";
import { Spinner } from "../ui/Spinner";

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
    const router = useRouter();
    const productsInCart = useCart((state) => state.cart);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
        if (productsInCart.length === 0) {
            router.replace("/");
        }
    }, [productsInCart, router]);

    if (loading) {
        return (
            <div className="grid place-content-center py-10" role="status">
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
                    <span className="shrink-0 rounded-lg">
                        <Image src={product.images[0]} width={1000} height={1000} alt={product.name} className="rounded-lg w-[100px] h-[100px] object-cover" />
                    </span>
                    <div className="w-full flex flex-col gap-1">
                        <span className="flex justify-between gap-2">
                            <p className="font-semibold text-ink">{product.name}</p>
                            <p className="font-semibold text-ink">x{product.quantity}</p>
                        </span>
                        <div className="flex items-center gap-2 text-sm text-ink-soft">
                            <span
                                className="inline-block h-5 w-5 rounded-full border border-cream-300"
                                style={{ backgroundColor: product.color }}
                                role="img"
                                aria-label={`Color ${colorNames[product.color] ?? product.color}`}
                            ></span>
                            <span>{product.fragrance}</span>
                        </div>

                        <p className="font-bold text-terracotta-600">$ {(product.price * product.quantity).toFixed(2)}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}
