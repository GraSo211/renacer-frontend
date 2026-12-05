import { ReactNode } from "react";

interface Props {
    titulo: string;
    texto: string;
    children: ReactNode;
}

export default function Cartel({ titulo, texto, children }: Props) {
    return (
        <article className="flex flex-col items-center gap-5 text-center">
            <div className="grid h-16 w-16 shrink-0 place-content-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 transition-transform duration-300 hover:scale-105">
                {children}
            </div>
            <div className="flex flex-col items-center gap-2">
                <h2 className="font-serif text-xl text-white xl:text-2xl">{titulo}</h2>
                <span className="h-px w-10 bg-amber-300"></span>
                <p className="text-balance leading-relaxed text-ink-soft/80 xl:text-md 2xl:text-lg">{texto}</p>
            </div>
        </article>
    );
}
