"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

export default function Page() {
    const [aromas, setAromas] = useState<Aroma[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        const fetchAromas = async () => {
            try {
                const res = await fetch("http://localhost:3000/api/fragrances/");
                if (!res.ok) throw new Error("Error en la carga: " + res.statusText);
                const data = await res.json();
                setAromas(data);
            } catch (error:unknown) {
                setError("Problemas al cargar los aromas: "+ error.message || "Ocurrió un error");
                
            } finally {
                setCargando(false);
            }
        };

        fetchAromas();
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
        <div className="flex flex-col items-center">
            <h1 className=" mt-2 font-bold text-2xl 2xl:text-4xl ">Aromas</h1>
            <ul className="w-3/4 mt-2 grid place-items-center gap-5 p-5 border mb-[2rem] grid-cols-1 xl:grid-cols-3">
                {aromas.map((aroma) => (
                    <li key={aroma.id} className="border p-2 flex flex-col items-center">
                        <div
                            style={{ backgroundImage: `url(${aroma.image})` }}
                            className="bg-cover mb-2 rounded bg-center text-white w-full h-full aspect-square"
                        >
                            <article className="items-center text-center w-full h-full bg-opacity-50 bg-black backdrop-blur-lg opacity-0 hidden hover:opacity-100 xl:flex xl:text-lg 2xl:text-xl ">
                                {aroma.description}
                            </article>
                        </div>
                        <h1 className="border-t-[1px] text-center xl:text-xl 2xl:text-2xl ">{aroma.name}</h1>
                        <article className="text-pretty text-sm text-left w-full h-full px-5 flex xl:hidden">{aroma.description}</article>
                    </li>
                ))}
            </ul>
        </div>
    );
}
