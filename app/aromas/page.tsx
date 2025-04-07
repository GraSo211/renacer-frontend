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
        <main className="flex flex-col items-center">
            <h1 className=" mt-2 font-bold text-2xl 2xl:text-4xl ">Aromas</h1>

            {!aromas.ok ? (
                <div className="grid place-content-center w-full h-full"> No hay aromas para mostrar.</div>
            ) : (

                <ul className="w-3/4 mt-2 grid place-items-center gap-5 p-5 border border-gray-300 rounded-2xl mb-[2rem] grid-cols-1 xl:grid-cols-3">
                    {aromas.fragrances!.map((aroma) => (
                        <li key={aroma.id} className="border border-gray-300 p-2 w-70 flex flex-col rounded-lg items-center">
                            <div style={{ backgroundImage: `url(${aroma.image})` }} className="bg-cover mb-2 rounded bg-center text-white w-full h-full aspect-square">
                                <article className="items-center text-center w-full h-full  bg-black/50 backdrop-blur-lg opacity-0 hidden hover:opacity-100 xl:grid  xl:text-lg 2xl:text-xl ">
                                    {aroma.description}
                                </article>
                            </div>
                            <h1 className="border-t-[1px]  border-gray-300 text-center xl:text-xl 2xl:text-2xl ">{aroma.name}</h1>
                            <span className="text-pretty text-sm text-center  w-full h-full px-5 flex xl:hidden">{aroma.description}</span>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}
