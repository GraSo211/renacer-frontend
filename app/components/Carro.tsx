"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCarro } from "../services/useCarro";
export default function Carro() {
    const [precioFinal, setPrecioFinal] = useState<number>(0);
    const [carroCantidad, setCarroCantidad] = useState<number>(0);
    const { carro, eliminarProducto, limpiarCarrito } = useCarro();
    const [carroVisible, setCarroVisible] = useState<boolean>(false);
    const pathName = usePathname();
    

    const colores:{[key:string]:string} = {
        "blue": "azul",
        "red": "rojo",
        "white": "blanco",
        "black": "negro",
        "green": "verde",
        "yellow": "amarillo",
        "purple": "violeta",
        "pink": "rosa",
        "orange": "naranja"
    
    }



    function finalizarCompra() {
        let mensajeProductos = "";
        carro.forEach(
            (producto: any, index: number) =>
                (mensajeProductos += `Producto ${index + 1}: *${producto.nombre}*\nTipo: ${producto.tipo}\nColor: ${colores[producto.color]}\nCantidad: ${
                    producto.cantidad
                }\nAroma ${producto.aroma}\n\n`)
        );

        let mensaje =
            "Hola! Estoy interesado en comprar los siguientes productos:\n" +
            mensajeProductos +
            "El precio final por todos los productos es: $*" +
            precioFinal +
            "*";
        const enlaceWhatsApp = "https://wa.me/" + "5493512237436" + "?text=" + encodeURIComponent(mensaje);
        window.open(enlaceWhatsApp, "_blank");
    }

    
    useEffect(() => {
        if(carroVisible)setCarroVisible(!carroVisible)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathName]);

    useEffect(() => {
        let total = 0;
        carro.forEach((producto: any) => {
            total += producto.cantidad * producto.precio;
        });
        setPrecioFinal(total);

        setCarroCantidad(carro.length)


        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [carro]);

    return (
        <article className={`${pathName === "/" ? "hidden" : ""} w-full `}>
            <button
                className={`  relative    z-30   hover:opacity-20 `}
                onClick={() => {
                    setCarroVisible(!carroVisible)
                }}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-shopping-cart hd:w-[25px] hd:h-[25px] full-hd:w-[35px] full-hd:h-[35px] 2k:w-[45px] 2k:h-[45px] "
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="#ffffff"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                    <path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                    <path d="M17 17h-11v-14h-2" />
                    <path d="M6 5l14 1l-1 7h-13" />
                </svg>
                <div className="bg-white absolute text-xs text-center flex font-bold justify-center items-center   w-3 h-3 rounded-full top-4 left-4 hd:top-3 hd:left-3 full-hd:w-4 full-hd:h-4 full-hd:text-sm full-hd:top-4 full-hd:left-4 2k:text-base 2k:top-6 2k:left-6 2k:w-5 2k:h-5 ">{carroCantidad}</div>
            </button>

            <div
                
                className={`${carroVisible?"absolute":"hidden" } hd:top-16 full-hd:top-24 2k:top-28 w-full hd:w-1/4  z-50 text-white left-[75%]  bg-black  h-screen  overflow-y-scroll    `}
            >
                <div className="   w-full   flex flex-col  justify-center  mb-[20%]  items-center hd:w-auto">
                    <h1 className="pt-3 font-bold border-b    top-10 mb-4   hd:text-xl full-hd:text-2xl 2k:text-3xl ">Productos en Carrito</h1>
                    <div className="flex flex-col justify-center   items-center gap-3 mt-3 pt-3 ">
                        {carro.length !== 0 ? (
                            carro.map((producto: any) => (
                                <div key={producto.id} className=" border max-w-60  full-hd:max-w-72  2k:max-w-96  ">
                                    {/* eslint-disable-next-line @next/next/no-img-element*/}
                                    <img
                                        className="w-60 h-60 object-cover full-hd:w-72 full-hd:h-72 2k:w-96 2k:h-96"
                                        alt="Imagen del producto"
                                        src={producto.imagen}
                                    ></img>

                                    <div className="border p-2">
                                        <div className="flex flex-row justify-around items-center ">
                                            <h2 className="font-bold text-lg full-hd:text-xl 2k:text-2xl">{producto.nombre}</h2>
                                            <p>{producto.tipo}</p>
                                        </div>
                                        <div className="flex flex-row justify-center items-center gap-2">
                                            <p>Color:</p>
                                            <div className="w-3 h-3 border border-white" style={{ backgroundColor: producto.color }}></div>
                                        </div>

                                        <p>Aroma: {producto.aroma}</p>
                                        <p>Cantidad: {producto.cantidad}</p>
                                        <div className="flex flex-row justify-between mx-5 items-center">
                                            <p className="text-green-500 font-bold text-xl full-hd:text-2xl 2k:text-3xl">$ {producto.precio}</p>
                                            <button className="hover:scale-105" onClick={() => eliminarProducto(producto)}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className={`${
                                                        carro.length === 0 && "hidden"
                                                    } icon icon-tabler icon-tabler-shopping-cart-x w-7 h-7 full-hd:w-14 full-hd:h-14 2k:w-12 2k:h-12 `}
                                                    width="44"
                                                    height="44"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="1.5"
                                                    stroke="#dc2626"
                                                    fill="none"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                    <path d="M4 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                                                    <path d="M13 17h-7v-14h-2" />
                                                    <path d="M6 5l14 1l-1 7h-13" />
                                                    <path d="M22 22l-5 -5" />
                                                    <path d="M17 22l5 -5" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                            ))
                        ) : (
                            <h2>No hay productos en el carrito</h2>
                        )}
                        {carro.length !== 0 ? (<p>Precio Total: {precioFinal}</p>):""}
                        {carro.length !== 0 ? (
                            <div className="flex flex-row p-3 gap-10">
                                <button
                                    className="flex flex-row justify-center items-center border border-red-600 rounded p-3  hover:scale-105"
                                    onClick={() => limpiarCarrito()}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="icon icon-tabler icon-tabler-shopping-cart-off w-7 h-7 full-hd:w-14 full-hd:h-14 2k:w-18 2k:h-18"
                                        width="44"
                                        height="44"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="#dc2626"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                                        <path d="M17 17a2 2 0 1 0 2 2" />
                                        <path d="M17 17h-11v-11" />
                                        <path d="M9.239 5.231l10.761 .769l-1 7h-2m-4 0h-7" />
                                        <path d="M3 3l18 18" />
                                    </svg>
                                    Limpiar Carrito
                                </button>
                                <button
                                    className="flex flex-row justify-center items-center border border-green-500 rounded p-3  hover:scale-105"
                                    onClick={() => finalizarCompra()}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="icon icon-tabler icon-tabler-shopping-cart-copy w-7 h-7 full-hd:w-14 full-hd:h-14 2k:w-18 2k:h-18"
                                        width="44"
                                        height="44"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="#22c55e"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <path d="M4 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                                        <path d="M11.5 17h-5.5v-14h-2" />
                                        <path d="M6 5l14 1l-1 7h-13" />
                                        <path d="M15 19l2 2l4 -4" />
                                    </svg>
                                    Finalizar Compra
                                </button>
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}
