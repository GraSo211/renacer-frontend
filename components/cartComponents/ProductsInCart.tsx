"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import QuantitySelector from "../productComponents/QuantitySelector";

import { useCart } from "@/services/stores/cart";
import Link from "next/link";

export default function ProductsInCart() {
    const productsInCart = useCart((state) => state.cart);
    const removeProduct = useCart((state) => state.removeFromCart);
    const updateQuantProd = useCart((state) => state.updateProductQuantity);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
    }, []);

    return (
        <>
            {/* Items */}

            {loading ? (
                <span className="text-center">Loading...</span>
            ) : (
                productsInCart.map((product, index) => (
                    <div key={index} className="flex mb-2 border border-gray-100 justify-center  p-1 rounded-md ">
                        <Link className=" h-fit rounded mr-2" href={"/producto/" + product.slug}>
                            <Image src={product.images[0]} width={1000} height={1000} alt={product.name} className="mr-5 rounded   w-[100px] h-[100px] object-cover"></Image>
                        </Link>
                        <div className="  w-full">
                            <Link href={"/producto/" + product.slug} className="hover:underline">
                                <p>{product.name}</p>
                            </Link>
                            <div className="flex gap-10">
                                <div style={{backgroundColor:product.color}} className="border border-gray-300 h-5 w-5" ></div>
                                <p>{product.fragrance}</p>
                            </div>

                            <p>$ {product.price}</p>
                            <QuantitySelector quantity={product.quantity} onQuantityChange={(quantity) => updateQuantProd(product, quantity)}></QuantitySelector>
                            <button
                                className="underline mt-3 cursor-pointer "
                                onClick={() => {
                                    removeProduct(product);
                                }}
                            >
                                {" "}
                                Remover{" "}
                            </button>
                        </div>
                    </div>
                ))
            )}
        </>
    );
}
