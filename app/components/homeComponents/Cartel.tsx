import { ReactNode } from "react";


interface Props {
    titulo: string;
    texto: string;
    children: ReactNode;
}

export default function Cartel({ titulo, texto, children }: Props) {
    return (
        <article className={" w-full   text-black     "}>
            <div className="w-full flex    flex-row gap-1 items-center">
               {children}
                <div className="w-3/4  flex  gap-2 flex-col items-start flex-1">
                    <div className="gap-1 w-full flex flex-col items-start justify-start">
                        <h2 className="w-1/4 font-bold  xl:w-full xl:text-md 2xl:text-xl ">{titulo}</h2>
                        <div className="h-px  bg-gray-200 hidden xl:block w-1/4"></div>
                    </div>

                    <p className=" w-3/4   text-balance xl:w-full xl:text-md 2xl:text-xl  leading-relaxed ">{texto}</p>
                </div>
            </div>
        </article>
    );
}
