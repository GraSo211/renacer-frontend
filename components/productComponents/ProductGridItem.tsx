"use client";

import Image from "next/image";
import Link from "next/link";

interface Producto {
    id: string;
    name: string;
    category: string;
    description: string;
    images: string[];
    price: number;
    slug: string;
}

import { useState } from "react";

interface Props {
    product: Producto;
}

export const ProductGridItem = ({ product }: Props) => {
    const [displayImage, setDisplayImage] = useState(product.images[0]);
    const hasSecondImage = !!product.images[1];

    return (
        <article className="group overflow-hidden rounded-card bg-white shadow-soft transition-shadow hover:shadow-lift">
            <Link
                href={`/producto/${product.slug}`}
                className="block relative aspect-square overflow-hidden"
                aria-label={`Ver detalles de ${product.name}`}
            >
                <Image
                    src={displayImage}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={500}
                    height={500}
                    onMouseEnter={() => hasSecondImage && setDisplayImage(product.images[1])}
                    onMouseLeave={() => setDisplayImage(product.images[0])}
                />
                <span className="absolute top-3 left-3 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white shadow-soft">
                    {product.category === "MOLDE" ? "Molde" : "Envase"}
                </span>
            </Link>

            <div className="p-4 flex flex-col gap-1">
                <Link
                    href={`/producto/${product.slug}`}
                    className="font-semibold text-ink transition-colors hover:text-amber-600"
                >
                    {product.name}
                </Link>
                <span className="text-lg font-bold text-terracotta-600">${product.price.toFixed(2)}</span>
            </div>
        </article>
    );
};
