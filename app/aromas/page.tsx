interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

//chsn
import type { Metadata } from "next";
import { SHARE_IMAGES } from "@/lib/seo";

import { getFragrances } from "../../actions/fragrances/getFragrances";

const title = "Aromas y fragancias para velas";
const description =
    "Conocé todas las fragancias de las velas Renacer: aromas florales, frutales, cítricos y amaderados para crear el ambiente perfecto en tu hogar.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/aromas" },
    openGraph: { title, description, url: "/aromas", images: SHARE_IMAGES },
    twitter: { card: "summary_large_image", title, description, images: SHARE_IMAGES },
};

interface Res {
    ok: boolean;
    fragrances?: Aroma[];
}

export default async function Page() {
    const aromas: Res = await getFragrances();

    return (
        <main className="flex flex-1 flex-col items-center bg-cream-50 px-4 pb-8 text-ink">
            <div className="mt-8 mb-6 text-center">
                <span className="text-sm font-medium text-amber-300">Fragancias</span>
                <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">Aromas</h1>
            </div>

            {!aromas.ok ? (
                <div className="grid place-content-center w-full h-full text-ink-soft">No hay aromas para mostrar.</div>
            ) : (
                <ul className="mt-2 grid w-full max-w-[1200px] grid-cols-1 items-stretch justify-items-center gap-6 p-5 sm:grid-cols-2 xl:grid-cols-3">
                    {aromas.fragrances!.map((aroma) => (
                        <li key={aroma.id} className="flex w-full max-w-[320px] flex-col overflow-hidden rounded-card border border-cream-200 bg-cream-100 shadow-soft">
                            <div
                                style={{ backgroundImage: `url(${aroma.image})` }}
                                className="bg-cover bg-center w-full aspect-square"
                                role="img"
                                aria-label={`Imagen del aroma ${aroma.name}`}
                            ></div>
                            <div className="p-4 flex flex-col gap-2">
                                <h2 className="text-center font-serif text-xl text-ink 2xl:text-2xl">{aroma.name}</h2>
                                <p className="text-pretty text-sm text-center text-ink-soft">{aroma.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}
