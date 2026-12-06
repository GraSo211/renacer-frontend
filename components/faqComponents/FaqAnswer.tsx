import Link from "next/link";
import { parseAnswer } from "@/lib/faq";

const linkClass = "font-medium text-amber-300 underline-offset-4 hover:underline";

/** Muestra una respuesta con sus enlaces `[texto](url)`, respetando los saltos de línea. */
export function FaqAnswer({ answer }: { answer: string }) {
    return (
        <span className="whitespace-pre-line">
            {parseAnswer(answer).map((part, i) => {
                if (part.type === "text") return <span key={i}>{part.text}</span>;
                if (part.external) {
                    return (
                        <a key={i} href={part.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            {part.text}
                        </a>
                    );
                }
                return (
                    <Link key={i} href={part.href} className={linkClass}>
                        {part.text}
                    </Link>
                );
            })}
        </span>
    );
}
