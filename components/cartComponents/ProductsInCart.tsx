"use client";
import React, { useEffect, useState } from "react";
import { QuantityStepper } from "../ui/QuantityStepper";
import { Spinner } from "../ui/Spinner";
import { OrderLine } from "../orderComponents/OrderLine";
import { useCart } from "@/services/stores/cart";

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
        <ul className="flex flex-col gap-3">
            {productsInCart.map((product, index) => (
                <OrderLine
                    key={`${product.id}-${product.color}-${product.fragrance}-${index}`}
                    name={product.name}
                    image={product.images[0]}
                    href={"/producto/" + product.slug}
                    color={product.color}
                    aroma={product.fragrance}
                    price={product.price}
                    quantity={product.quantity}
                >
                    <QuantityStepper quantity={product.quantity} onChange={(quantity) => updateQuantProd(product, quantity)} />
                    <button
                        type="button"
                        onClick={() => removeProduct(product)}
                        aria-label={`Quitar ${product.name} del carrito`}
                        className="min-h-11 px-1 text-sm text-ink-soft underline-offset-4 transition-colors hover:text-terracotta-400 hover:underline"
                    >
                        Quitar
                    </button>
                </OrderLine>
            ))}
        </ul>
    );
}
