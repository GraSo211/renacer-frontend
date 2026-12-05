import { ReactNode } from "react";
import { clsx } from "clsx";

interface PageHeadingProps {
    eyebrow?: string;
    title: ReactNode;
    description?: ReactNode;
    align?: "left" | "center";
    /** Acción alineada a la derecha del título (solo con align="left"). */
    action?: ReactNode;
    className?: string;
}

/** Encabezado de página con la misma línea visual que el hero: eyebrow ámbar, título serif y filete dorado. */
export function PageHeading({ eyebrow, title, description, align = "left", action, className }: PageHeadingProps) {
    const centered = align === "center";
    // margen inferior por defecto, salvo que className traiga el suyo (clsx no resuelve conflictos)
    const hasBottomMargin = /(^|\s)mb-/.test(className ?? "");
    return (
        <div className={clsx(!hasBottomMargin && "mb-8", "flex flex-wrap items-end justify-between gap-4", centered && "justify-center text-center", className)}>
            <div className={clsx("flex flex-col", centered && "items-center")}>
                {eyebrow && <span className="text-xs font-medium uppercase tracking-[0.18em] text-amber-300">{eyebrow}</span>}
                <h1 className="mt-2 font-serif text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
                <span className="mt-3 block h-px w-12 bg-amber-400" aria-hidden="true"></span>
                {description && <p className="mt-4 max-w-xl text-ink-soft">{description}</p>}
            </div>
            {action && !centered && <div className="shrink-0">{action}</div>}
        </div>
    );
}
