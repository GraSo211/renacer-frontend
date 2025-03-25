"use client";
import React, { useEffect, useState } from "react";
import QuantitySelector from "./QuantitySelector";
import { MdAddShoppingCart } from "react-icons/md";
import { useCart } from "@/services/stores/cart";


type ProductCart = {
    id: string;
    slug: string;
    name: string;
    images: string[];
    price: number;
    quantity: number;
    color: string;
    fragrance: string;
};


interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    images: string[];
    slug:string;
}

interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

interface Props{
    product: Product;
}

export default function AddToCart({product}:Props) {
    const [aromas, setAromas] = useState<Aroma[]>();

    const [colorSeleccionado, setColorSeleccionado] = useState("white");
    const [aromaSeleccionado, setAromaSeleccionado] = useState("Ninguno");
    const [cantproducts, setCantproducts] = useState(1);
    console.log(aromaSeleccionado, colorSeleccionado, cantproducts);

    const addToCart = useCart((cart) => cart.addToCart);
    useEffect(() => {
        fetch(`${process.env.BACKEND_URL}/api/fragrances/`)
            .then((response) => response.json())
            .then((data) => {
                setAromas(data);
            });
    }, []);

    const addProductToCart = (producto: Product) => {
        const productCart: ProductCart = { ...producto, quantity: cantproducts, fragrance: aromaSeleccionado, color: colorSeleccionado };
        addToCart(productCart);
    };

    return (
        <>
            {/* Selector Color */}
            <p className="font-bold text-base ">Color</p>
            <div className="flex flex-row   w-4/5 gap-1 xl:w-full">
                <select
                    onChange={(e) => {
                        setColorSeleccionado(e.currentTarget.value);
                    }}
                    className="w-4/5 cursor-pointer border border-gray-200"
                >
                    <option value={"white"}>Blanco</option>
                    <option value={"red"}>Rojo</option>
                    <option value={"blue"}>Azul</option>
                    <option value={"black"}>Negro</option>
                    <option value={"green"}>Verde</option>
                    <option value={"yellow"}>Amarillo</option>
                    <option value={"purple"}>Violeta</option>
                    <option value={"pink"}>Rosa</option>
                    <option value={"orange"}>Naranja</option>
                </select>
                <p className={` h-8 w-8 border border-black`} style={{ backgroundColor: `${colorSeleccionado}` }}></p>
            </div>

            {/* Selector Aroma */}
            <p className="font-bold text-base ">Aroma</p>

            <select
                onChange={(e) => {
                    setAromaSeleccionado(e.currentTarget.value);
                }}
                className="w-4/5 h-8 cursor-pointer border border-gray-200"
            >
                <option value={"Ninguno"}>Sin Aroma</option>
                {aromas?.map((aroma: Aroma) => (
                    <option key={aroma.id} value={aroma.name}>
                        {aroma.name}
                    </option>
                ))}
            </select>

            {/* Selector Cantidad */}
            <p className="font-bold text-base  ">Cantidad:</p>
            <QuantitySelector onQuantityChange={setCantproducts} quantity={cantproducts}></QuantitySelector>

            {/* Agregar al Carro*/}
            <button
                onClick={() => {
                                    addProductToCart(product);
                                }}

                className="flex flex-row justify-center items-center font-bold border mt-3   h-10 w-11/12 bg-blue-400 rounded-md self-center cursor-pointer text-xs select-none text-white hover:bg-blue-500 xl:text-base"
            >
                <MdAddShoppingCart size={25} className="mr-2" />
                Agregar al Carrito
            </button>
        </>
    );
}
