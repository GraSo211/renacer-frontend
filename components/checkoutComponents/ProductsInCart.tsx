"use client";
import React, { useEffect, useState } from "react";
import { useCart } from "@/services/stores/cart";
import { useRouter } from "next/navigation";
import { Spinner } from "../ui/Spinner";
import { OrderLine } from "../orderComponents/OrderLine";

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
        <ul className="flex flex-col gap-3">
            {productsInCart.map((product, index) => (
                <OrderLine
                    key={`${product.id}-${product.color}-${product.fragrance}-${index}`}
                    name={product.name}
                    image={product.images[0]}
                    color={product.color}
                    aroma={product.fragrance}
                    price={product.price}
                    quantity={product.quantity}
                />
            ))}
        </ul>
    );
}
