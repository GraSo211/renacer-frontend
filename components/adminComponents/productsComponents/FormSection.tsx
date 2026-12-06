import type { ReactNode } from "react";

interface Props {
    title: string;
    description?: string;
    children: ReactNode;
}

/** Bloque con título del formulario de producto del admin. */
export function FormSection({ title, description, children }: Props) {
    return (
        <fieldset className="flex flex-col gap-4 rounded-card border border-cream-300 bg-cream-50/40 p-5">
            <legend className="px-1 text-base font-semibold text-ink">{title}</legend>
            {description && <p className="-mt-2 text-sm text-ink-soft/80">{description}</p>}
            {children}
        </fieldset>
    );
}
