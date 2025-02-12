"use client";
interface Producto {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
    price: number;
}
type category = "MOLDE" | "ENVASE" | "";
type Orden = "mayorMenor" | "menorMayor" | "ninguno";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

export default function Page() {
    const [price, setprice] = useState<number>(0);
    const [category, setcategory] = useState<category>("");
    const [orden, setOrden] = useState<Orden>("ninguno");
    const [cargando, setCargando] = useState<boolean>(true);
    const [productos, setProductos] = useState<Producto[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [mostrarFiltro, setMostrarFiltro] = useState<boolean>(false)
    const categoryRef = useRef<HTMLSelectElement | null>(null);

    const productosFiltrados = (productos: Producto[]) => {
        return productos.filter((producto) => {
            return price <= producto.price && (category === "" || producto.category === category);
        });
    };

    const ordenarProductos = (productos: Producto[]) => {
        return productos.sort((productoA, productoB) => {
            //@ts-expect-error El price si  se puede convertir a float
            const priceA = parseFloat(productoA.price);
            //@ts-expect-error El price si  se puede convertir a float
            const priceB = parseFloat(productoB.price);
            if (orden === "menorMayor") {
                if (priceA > priceB) {
                    return 1;
                } else if (priceA < priceB) {
                    return -1;
                } else {
                    return 0;
                }
            } else if (orden === "mayorMenor") {
                if (priceA > priceB) {
                    return -1;
                } else if (priceA < priceB) {
                    return 1;
                } else {
                    return 0;
                }
            } else {
                return 1;
            }
        });
    };

    useEffect(() => {
        const fetchProductos = async () => {
            try {
                const res = await fetch("http://localhost:3000/api/products/");
                if (!res.ok) throw new Error("Error en la carga: " + res.statusText);
                const data = await res.json();
                setProductos(data);
            } catch (error: any) {
                setError("Problemas al cargar los productos: "+ error.message || "Ocurrió un error");
            } finally {
                setCargando(false);
            }
        };

        fetchProductos();
    }, []);

    if (cargando) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Image className="w-20 animate-spin" src="/images/cargando.png" height={100} width={100} alt="Cargando..." />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-screen text-red-500">
                <p>❌ Error: {error}</p>
            </div>
        );
    }

    return (
        <main className=" flex h-full flex-col items-center  justify-around ">
            <div className="relative flex flex-col justify-center items-center  xl:w-[60%] ">
                <div className="w-full sticky   z-40 bg-white top-28 ">
                    {/* test commit */}
                    <div className="flex flex-row  items-center  justify-between w-full  px-3 border-b mb-3 mt-5 xl:my-3">
                        <h1 className="font-bold text-2xl 2xl:text-4xl ">Productos</h1>
                        <button
                            className="border rounded-sm mb-1 p-1 hover:scale-105 text-[8px] w-1/4 xl:text-base xl:w-auto"
                            onClick={() => {
                                setMostrarFiltro(!mostrarFiltro)
                            }}
                        >
                            Filtrar u Ordenar
                        </button>
                    </div>

                    <div className={`${mostrarFiltro?"flex":"hidden"} items-center  justify-around mb-1 gap-3 border p-3 flex-col xl:items-start xl:flex-row `}>
                        <div className="flex flex-col  justify-center p-1 border items-center w-full xl:w-3/4">
                            <h2 className="font-bold text-2xl border-b">Filtrar</h2>

                            <div className="flex flex-col  justify-around  w-full gap-3 p-3 xl:flex-row">
                                <div className="flex flex-col border justify-around w-full  p-1 xl:w-1/2">
                                    <h3 className=" border-b font-bold "> Categoria</h3>
                                    <select
                                        ref={categoryRef}
                                        name="categoria"
                                        id="categoriaFiltro"
                                        className="w-full text-xs 2xl:text-base "
                                        onChange={(e) => {
                                            const valorSeleccionado = e.target.value as category;
                                            if (valorSeleccionado === "MOLDE" || valorSeleccionado === "ENVASE") {
                                                setcategory(valorSeleccionado);
                                            } else {
                                                setcategory("");
                                            }
                                        }}
                                    >
                                        <option value="">Todos</option>
                                        <option value="MOLDE">Molde</option>
                                        <option value="ENVASE">Envase</option>
                                    </select>
                                </div>

                                <div className="flex flex-col border gap-1 p-1 justify-center w-full xl:w-1/2 ">
                                    <h3 className="border-b font-bold">price a partir de:</h3>
                                    <span className="text-center">${price}</span>
                                    <input type="range" min={0} max={100000} defaultValue={0} onChange={(e) => setprice(e.target.valueAsNumber)}></input>
                                </div>
                            </div>
                            <button
                                className="rounded-sm bg-green-400 w-[95%] hover:bg-green-500"
                                onClick={() => {
                                    setprice(0);
                                    setcategory("");

                                    if(categoryRef.current)categoryRef.current.value ="";
                                }}
                            >
                                Reiniciar Filtros
                            </button>
                        </div>

                        <div className="flex flex-col  border p-3  justify-between items-center w-full xl:w-1/4">
                            <h2 className="font-bold border-b  text-2xl">Ordenar</h2>
                            <div className="flex  flex-col w-full border p-3 gap-2">
                                <h3 className=" border-b font-bold ">price</h3>
                                <select
                                    name="orden"
                                    id="orden"
                                    className="  w-full text-xs 2xl:text-base  "
                                    onChange={(e) => {
                                        const valorSeleccionado = e.target.value as Orden;
                                        if (valorSeleccionado === "mayorMenor" || valorSeleccionado === "menorMayor" || valorSeleccionado === "ninguno") {
                                            setOrden(valorSeleccionado);
                                        }
                                    }}
                                >
                                    <option className="" value={"ninguno"}>
                                        Ninguno
                                    </option>
                                    <option className="" value={"mayorMenor"}>
                                        Mayor a menor
                                    </option>
                                    <option className="" value={"menorMayor"}>
                                        Menor a mayor
                                    </option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                {cargando ? (
                    <Image className="w-20 flex justify-center items-center font-bold animate-spin " src="/images/cargando.png" height={100} width={100} alt="cargando..."></Image>
                ) : (
                    <ul className="grid  w-full  place-items-center gap-4 p-2 z-10    items-center grid-cols-1   xl:grid-cols-3 2xl:gap-10 2xl:grid-cols-4  ">
                        {productos ? (
                            ordenarProductos(productosFiltrados(productos)).map((prod: Producto) => (
                                <li key={prod.id} className="border rounded-md hover:shadow-xl w-3/4 xl:w-full    ">
                                    <Link href={`/productos/${prod?.category.toLowerCase() }/${prod?.id}`}>
                                        <Image alt="image of product." src={prod.image} height={500} width={500} className="aspect-square object-cover w-full"></Image>
                                        <div className="border-t px-4 ">
                                            <div className="flex flex-row justify-between   ">
                                                <h1 className="text-black   truncate   font-bold 2xl:text-xl ">{prod?.name}</h1>
                                                <h2 className="text-black xl:text-xs 2xl:text-sm ">{prod?.category}</h2>
                                            </div>

                                            <p className="text-red-600 font-bold xl:text-lg 2xl:text-xl">{"$" + prod?.price}</p>
                                        </div>
                                    </Link>
                                </li>
                            ))
                        ) : (
                            <h2>No hay productos para mostrar</h2>
                        )}
                    </ul>
                )}
            </div>
        </main>
    );
}
