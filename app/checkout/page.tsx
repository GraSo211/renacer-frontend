import React from "react";

import Link from "next/link";

import ProductsInCart from '../../components/checkoutComponents/ProductsInCart';
import PlaceOrder from '../../components/checkoutComponents/PlaceOrder';






export default function Page() {
    

    return (
        <main className="flex justify-center items-center  px-10 sm:px-0">
            <div className="flex flex-col  ">
                <h1 className={`font-bold  text-4xl mt-3 `}>Verificar Pedido</h1>
                <div className="grid grid-col-1 sm:grid-cols-2 gap-10 md:w-[1000px] ">
                    {/* Carrito */}
                    <section className="flex flex-col mt-5 ">
                        <span className="text-lg">Ajustar Elementos</span>
                        <Link href="/cart" className="underline b-5">
                            Editar Carrito
                        </Link>

                        {/* Items */}
                        <ProductsInCart></ProductsInCart>
                    </section>

                    {/* Checkout and Address */}
                    <PlaceOrder></PlaceOrder>
                    
                </div>
            </div>
        </main>
    );
}
