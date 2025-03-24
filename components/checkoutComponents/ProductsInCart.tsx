"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";


import { useCart } from "@/services/stores/cart";
import { useRouter } from "next/navigation";



export default function ProductsInCart() {
    const router = useRouter();
    const productsInCart = useCart((state) => state.cart);
    

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
        if(productsInCart.length === 0){
            router.replace("/")
        }
    }, [productsInCart,router]);

    return (
        <>
            {/* Items */}

            {loading ? (
                <span className="text-center">Loading...</span>
            ) : (
                productsInCart.map((product, index) => (
                    <div key={index} className="flex mb-5 border border-gray-100 justify-center  p-1 rounded-md ">
                        <span className="mt-1.5 h-fit rounded mr-2" >
                            <Image src={product.images[0]} width={1000} height={1000} alt={product.name} className="mr-5 rounded   w-[100px] h-[100px] object-cover"></Image>
                        </span>
                        <div className="  w-full">
                            <span className="flex  justify-between" >
                                <p>{product.name}</p>
                                <p className="font-semibold mr-3">{product.quantity}</p>
                            </span>
                            <div className="flex gap-10">
                                <div style={{backgroundColor:product.color}} className="border border-gray-300 h-5 w-5" ></div>
                                <p>{product.fragrance}</p>
                            </div>

                            <p className="font-bold">$ {product.price* product.quantity}</p>
                        
                        </div>
                    </div>
                ))
            )}
        </>
    );
}
