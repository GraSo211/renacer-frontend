"use client";
interface Producto {
    id: string;
    nombre: string;
    tipo: string;
    descripcion: string;
    imagen: string;
    precio: number;
}

interface Props{
    params:{
        category:string;
    }
}

import { notFound} from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";


export default function Page({params}:Props) {
    const {category} = params;


    const [producto, setProducto] = useState<Producto[] | []>([]);
    const [cargando, setCargando] = useState<boolean>(true);

    useEffect(() => {
        fetch(`https://back-renacer.vercel.app/productos/categorias/${category}`)
        .then((res) =>
            
            res
                .json()
                .then((data) => {
                    setProducto(data);
                    setCargando(false)
                })
                .catch((error) => console.error("Error al obtener datos:", error))
                
        );
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if(category !== "envase" && category !== "molde"){
        notFound();
    }

    return (
        <main className=" flex min-h-screen flex-col items-center  justify-around ">
            <div className="relative flex flex-col justify-center items-center  xl:w-1/2">
                <div className="w-full sticky bg-white top-[8%] xl:top-[10%]">
                    <div className="flex flex-row  items-center   w-full  px-3 border-b mb-3 mt-5 justify-between xl:my-3">
                        <h1 className="font-bold  xl:text-2xl full full-hd:text-3xl 2k:text-4xl">
                            <Link href={"/productos"}>Productos</Link>{" "}
                            <p className="text-gray-500 inline xl:text-sm full full-hd:text-base 2k:text-lg">
                                {">"} {category}
                            </p>{" "}
                        </h1>
                    </div>
                </div>
                {cargando?<Image className="w-20 flex justify-center items-center font-bold animate-spin " src="/images/cargando.png" height={100} width={100} alt="cargando..." ></Image> : 
                <ul className="grid  w-full place-items-center gap-4 items-center grid-cols-1 my-[30%] xl:my-[10%] xl:grid-cols-3">
                    {producto.map((prod: Producto) => (
                        <li key={prod.id} className="border rounded-md hover:shadow-xl">
                            
                            <Link href={`/productos/${prod?.tipo}/${prod?.id}`}>
                                <div
                                    className={` bg-center bg-contain  w-[200px] h-[200px] xl:text-base full full-hd:text-lg 2k:text-xl xl:w-[200px] full-hd:h-[200px]  full full-hd:w-[300px] full xl:h-[300px] 2k:w-[400px] 2k:h-[400px]`}
                                    style={{ backgroundImage: `url(${prod?.imagen})` }}
                                ></div>
                                <div className="border-t px-4">
                                    <div className="flex flex-row justify-between">
                                        <h1 className="text-black xl:text-lg full:text-xl 2k:text-2xl">{prod?.nombre}</h1>
                                        <h2 className="text-black xl:text-xs full:text-sm 2k:text-base">{prod?.tipo}</h2>
                                    </div>

                                    <p className="text-red-600 xl:text-lg full:text-xl 2k:text-2xl">{"$" + prod?.precio}</p>
                                </div>
                            </Link>
                            
                        </li>
                    ))}
                </ul>}
                
            </div>
        </main>
    );
}
