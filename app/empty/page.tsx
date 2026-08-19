import Link from "next/link";
import React from "react";
import { IoCartOutline } from "react-icons/io5";

export default function Page() {
    return (
        <main className="flex flex-col items-center justify-center p-6">
            <IoCartOutline size={80} className="text-amber-400 mb-4" aria-hidden="true" />

            <div className="text-center">
                <h1 className="text-2xl lg:text-3xl font-semibold text-brown-800">Tu carrito está vacío</h1>

                <Link
                    href="/"
                    className="mt-4 inline-block text-amber-700 text-lg lg:text-xl font-medium hover:text-amber-800 hover:underline transition"
                >
                    Regresar a la tienda
                </Link>
            </div>
        </main>
    );
}
