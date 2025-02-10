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
            } catch (error: any) {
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
            <h1 className="font-bold mt-2 hd:text-4xl full-hd:text-5xl 2k:text-6xl">Aromas</h1>
            <ul className="w-3/4 mt-2 grid place-items-center gap-5 p-5 border mb-[2rem] grid-cols-1 hd:grid-cols-3">
                {aromas.map((aroma) => (
                    <li key={aroma.id} className="border p-2 flex flex-col items-center">
                        <div
                            style={{ backgroundImage: `url(${aroma.image})` }}
                            className="bg-cover mb-2 rounded bg-center text-white w-52 h-52 hd:w-[250px] hd:h-[250px] full-hd:w-[400px] full-hd:h-[400px] 2k:w-[550px] 2k:h-[550px]"
                        >
                            <article className="items-center text-center w-full h-full bg-opacity-50 bg-black backdrop-blur-lg opacity-0 hidden hover:opacity-100 hd:flex hd:text-lg full-hd:text-xl 2k:text-2xl">
                                {aroma.description}
                            </article>
                        </div>
                        <h1 className="border-t-[1px] text-center hd:text-xl full-hd:text-2xl 2k:text-3xl">{aroma.name}</h1>
                        <article className="text-pretty text-sm text-left w-full h-full px-5 flex hd:hidden">{aroma.description}</article>
                    </li>
                ))}
            </ul>
        </div>
    );
}
