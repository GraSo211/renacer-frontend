interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

//chsn
import type { Metadata } from "next";

import { getFragrances } from "../../actions/fragrances/getFragrances";

export const metadata: Metadata = {
    title: "Aromas",
};

interface Res {
    ok: boolean;
    fragrances?: Aroma[];
}

export default async function Page() {
    const aromas: Res = await getFragrances();

    return (
        <main className="flex flex-col items-center px-4">
            <h1 className="mt-8 font-bold text-2xl 2xl:text-4xl text-brown-800">Aromas</h1>
            <span className="h-[3px] w-12 rounded-full bg-amber-400 mt-2 mb-8"></span>

            {!aromas.ok ? (
                <div className="grid place-content-center w-full h-full text-ink-soft">No hay aromas para mostrar.</div>
            ) : (
                <ul className="w-full max-w-[1200px] mt-2 grid place-items-center gap-6 p-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
                    {aromas.fragrances!.map((aroma) => (
                        <li key={aroma.id} className="w-full max-w-[320px] overflow-hidden rounded-card bg-white shadow-soft border border-cream-200 flex flex-col">
                            <div
                                style={{ backgroundImage: `url(${aroma.image})` }}
                                className="bg-cover bg-center w-full aspect-square"
                                role="img"
                                aria-label={`Imagen del aroma ${aroma.name}`}
                            ></div>
                            <div className="p-4 flex flex-col gap-2">
                                <h2 className="text-xl 2xl:text-2xl font-semibold text-brown-800 text-center">{aroma.name}</h2>
                                <p className="text-pretty text-sm text-center text-ink-soft">{aroma.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}
