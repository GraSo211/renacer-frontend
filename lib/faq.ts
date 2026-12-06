import type { Faq, FaqSection } from "@/types/faq";

/**
 * Agrupa las preguntas (ya ordenadas por posición) por sección. Cada sección
 * aparece donde aparece su primera pregunta; así el admin y la página pública
 * muestran siempre el mismo orden.
 */
export function groupBySection(faqs: Faq[]): FaqSection[] {
    const sections: FaqSection[] = [];
    const byTitle = new Map<string, FaqSection>();
    for (const faq of faqs) {
        let section = byTitle.get(faq.section);
        if (!section) {
            section = { title: faq.section, faqs: [] };
            byTitle.set(faq.section, section);
            sections.push(section);
        }
        section.faqs.push(faq);
    }
    return sections;
}

export type AnswerPart = { type: "text"; text: string } | { type: "link"; text: string; href: string; external: boolean };

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Separa una respuesta en texto y enlaces `[texto](url)`. Solo se aceptan rutas
 * internas (`/...`), https y mailto; cualquier otro esquema queda como texto.
 */
export function parseAnswer(answer: string): AnswerPart[] {
    const parts: AnswerPart[] = [];
    let last = 0;
    for (const match of answer.matchAll(LINK)) {
        const [whole, text, href] = match;
        const index = match.index ?? 0;
        if (index > last) parts.push({ type: "text", text: answer.slice(last, index) });
        const internal = href.startsWith("/") && !href.startsWith("//");
        if (internal || /^(https:\/\/|mailto:)/i.test(href)) {
            parts.push({ type: "link", text, href, external: !internal });
        } else {
            parts.push({ type: "text", text });
        }
        last = index + whole.length;
    }
    if (last < answer.length) parts.push({ type: "text", text: answer.slice(last) });
    return parts;
}

/** La respuesta sin la sintaxis de enlaces (para JSON-LD). */
export const plainAnswer = (answer: string) => parseAnswer(answer).map((p) => p.text).join("");
