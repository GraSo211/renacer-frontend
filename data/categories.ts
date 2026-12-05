/**
 * Categorías del catálogo. El backend las maneja como enum (ENVASE, MOLDE);
 * la URL usa el slug en minúsculas: /productos/envase, /productos/molde.
 */
export interface Category {
    /** Valor que espera el backend. */
    value: "ENVASE" | "MOLDE";
    slug: string;
    /** Nombre corto (filtros, migas de pan). */
    label: string;
    /** Título de la colección. */
    title: string;
    description: string;
}

export const CATEGORIES: Category[] = [
    {
        value: "ENVASE",
        slug: "envase",
        label: "Envase",
        title: "Velas en envase",
        description: "Velas en frascos y recipientes, listas para encender en cualquier rincón.",
    },
    {
        value: "MOLDE",
        slug: "molde",
        label: "Molde",
        title: "Velas de molde",
        description: "Velas con forma, para decorar y encender. Cada pieza, hecha a mano.",
    },
];

export const getCategoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug.toLowerCase());

export const getCategoryByValue = (value?: string | null) =>
    value ? CATEGORIES.find((c) => c.value === value.toUpperCase()) : undefined;
