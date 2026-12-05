"use client";
import { useEffect, useState } from "react";
import { IoHeart, IoHeartOutline } from "react-icons/io5";
import { useWishlist } from "@/services/stores/wishlist";
import { clsx } from "clsx";

interface WishlistButtonProps {
    productId: string;
    productName: string;
    className?: string;
    size?: number;
}

export function WishlistButton({ productId, productName, className, size = 22 }: WishlistButtonProps) {
    const toggle = useWishlist((state) => state.toggle);
    const isFavorite = useWishlist((state) => state.has(productId));
    const [justToggled, setJustToggled] = useState(false);
    // Los favoritos viven en localStorage: el servidor no los conoce. Hasta montar se
    // renderiza como "no favorito" para que el HTML coincida y no falle la hidratación.
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const has = mounted && isFavorite;

    const handleClick = () => {
        toggle(productId);
        setJustToggled(true);
        setTimeout(() => setJustToggled(false), 800);
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            aria-pressed={has}
            aria-label={has ? `Quitar ${productName} de favoritos` : `Agregar ${productName} a favoritos`}
            className={clsx(
                "grid h-11 w-11 place-content-center rounded-full shadow-soft transition-all duration-200 hover:scale-110 focus-visible:outline-3 focus-visible:outline-amber-400",
                has ? "bg-terracotta-500 text-white" : "bg-white/90 text-terracotta-500 hover:text-terracotta-600",
                justToggled && "scale-110",
                className
            )}
        >
            {has ? <IoHeart size={size} aria-hidden="true" /> : <IoHeartOutline size={size} aria-hidden="true" />}
        </button>
    );
}
