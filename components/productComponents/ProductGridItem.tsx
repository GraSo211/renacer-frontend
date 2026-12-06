"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import type { Product } from "@/types/product";
import { WishlistButton } from "./WishlistButton";
import { formatPrice } from "@/services/formatPrice";
import { getCategoryByValue } from "@/data/categories";
import { IoStar } from "react-icons/io5";

interface Props {
    product: Product;
    tone?: "dark" | "light";
}

export const ProductGridItem = ({ product, tone = "dark" }: Props) => {
    const [displayImage, setDisplayImage] = useState(product.images[0]);
    const hasSecondImage = !!product.images[1];
    const isOutOfStock = product.stock != null && product.stock <= 0;
    const hasSale = !!product.salePrice && product.salePrice < product.price;

    const displayPrice = hasSale ? product.salePrice! : product.price;
    const discount = hasSale ? Math.round((1 - product.salePrice! / product.price) * 100) : 0;
    const categoryLabel = getCategoryByValue(product.category)?.label;
    const hasReviews = !!product.reviewCount && product.rating != null;
    const light = tone === "light";
    const priceClass = light ? "text-[#9b6b2f]" : "text-amber-300";

    return (
        <article className={`group relative flex w-full flex-col overflow-hidden rounded-card border shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift ${
                light ? "border-[#2b211a]/10 bg-[#fffaf2] hover:border-[#2b211a]/20" : "border-white/10 bg-[#151b17] hover:border-white/20"
            }`}>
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

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
                    {isOutOfStock ? (
                        <Badge tone="neutral" className="bg-brown-800 text-white">
                            AGOTADO
                        </Badge>
                    ) : (
                        <>
                            {hasSale ? (
                                <Badge tone="terracotta">-{discount}%</Badge>
                            ) : (
                                product.badge === "OFERTA" && <Badge tone="terracotta">OFERTA</Badge>
                            )}
                            {product.badge === "NUEVO" && <Badge tone="amber">NUEVO</Badge>}
                        </>
                    )}
                </div>

                {/* Overlay cuando está agotado */}
                {isOutOfStock && (
                    <div className="absolute inset-0 grid place-content-center bg-black/55 backdrop-blur-[1px]">
                        <span className="rounded-full bg-brown-800 px-4 py-1.5 text-sm font-semibold text-white">Sin stock</span>
                    </div>
                )}
            </Link>

            {/* Botón de favoritos */}
            <div className="absolute top-3 right-3">
                <WishlistButton productId={product.id} productName={product.name} />
            </div>

            <div className="flex flex-1 flex-col gap-1 p-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                    {categoryLabel && <span className={light ? "text-[#2b211a]/70" : "text-ink-soft"}>{categoryLabel}</span>}
                    {/* Las reviews todavía no existen: la fila aparece sola cuando el backend mande rating. */}
                    {hasReviews && (
                        <span className={`ml-auto inline-flex items-center gap-1 font-semibold ${light ? "text-[#2b211a]" : "text-ink"}`}>
                            <IoStar className="text-amber-400" aria-hidden="true" />
                            {product.rating!.toFixed(1)}
                            <span className="sr-only">de 5, {product.reviewCount} reseñas</span>
                        </span>
                    )}
                </div>
                <Link
                    href={`/producto/${product.slug}`}
                        className={`font-medium transition-colors ${light ? "text-[#2b211a] hover:text-[#9b6b2f]" : "text-white hover:text-amber-300"}`}
                >
                    {product.name}
                </Link>

                <div className="mt-auto flex items-baseline gap-2 pt-1">
                    {hasSale ? (
                        <>
                            <span className={`text-lg font-semibold ${priceClass}`}>{formatPrice(displayPrice)}</span>
                            <span className={`text-sm line-through ${light ? "text-[#2b211a]/70" : "text-ink-soft/60"}`}>{formatPrice(product.price)}</span>
                        </>
                    ) : (
                        <span className={`text-lg font-semibold ${priceClass}`}>{formatPrice(product.price)}</span>
                    )}
                </div>
            </div>
        </article>
    );
};
