export interface Faq {
    id: number;
    section: string;
    question: string;
    /** Texto plano; `[texto](/ruta)` se muestra como enlace. */
    answer: string;
    position: number;
}

export interface FaqInput {
    section: string;
    question: string;
    answer: string;
}

export interface FaqSection {
    title: string;
    faqs: Faq[];
}
