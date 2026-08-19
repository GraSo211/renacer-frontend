import { ReactNode } from "react";

interface Props {
    titulo: string;
    texto: string;
    children: ReactNode;
}

export default function Cartel({ titulo, texto, children }: Props) {
    return (
        <article className="flex flex-col items-center gap-5 text-center">
            <div className="grid h-20 w-20 shrink-0 place-content-center rounded-full bg-amber-100 text-amber-700 shadow-soft transition-transform duration-300 hover:scale-105">
                {children}
            </div>
            <div className="flex flex-col items-center gap-2">
                <h2 className="font-bold text-lg xl:text-xl 2xl:text-2xl text-brown-800">{titulo}</h2>
                <span className="h-px w-10 bg-amber-300"></span>
                <p className="text-balance text-ink-soft leading-relaxed xl:text-md 2xl:text-lg">{texto}</p>
            </div>
        </article>
    );
}
