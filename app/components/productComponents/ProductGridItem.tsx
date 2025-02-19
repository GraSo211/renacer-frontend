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
}

import { useState } from "react";

interface Props {
    product: Producto;
}

export const ProductGridItem = ({ product }: Props) => {
    const [displayImage, setDisplayImage] = useState(product.images[0]);

    return (
        <div className="rounded-md overflow-hidden fade-in bg-slate-50">
            <Link href={`/producto/${product.id}`}>
                <Image
                    src={displayImage}
                    alt={product.name}
                    className="w-full object-cover rounded  "
                    width={500}
                    height={500}
                    onMouseEnter={() => setDisplayImage(product.images[1])}
                    onMouseLeave={() => setDisplayImage(product.images[0])}
                />
            </Link>

            <div className="p-4 flex flex-col">
                <Link className="hover:text-blue-600" href={`/producto/${product.id}`}>
                    {product.name}
                </Link>
                <span className="font-bold">${product.price.toFixed(2)}</span>
            </div>
        </div>
    );
};
