interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
    /** "light" para fondos claros (portada); "dark" por defecto. */
    tone?: "dark" | "light";
}

export function SectionHeading({ eyebrow, title, description, tone = "dark" }: SectionHeadingProps) {
    const light = tone === "light";
    return (
        <div className="flex flex-col items-center gap-3 text-center">
            {eyebrow && (
                <span className={light ? "text-xs font-medium uppercase tracking-[.18em] text-[#9b6b2f]" : "text-xs font-medium text-amber-300"}>
                    {eyebrow}
                </span>
            )}
            <h2 className={`font-serif text-4xl sm:text-5xl ${light ? "text-[#2b211a]" : "text-white"}`}>{title}</h2>
            <span className={`h-px w-12 ${light ? "bg-[#9b6b2f]" : "bg-amber-400"}`}></span>
            {description && <p className={`max-w-xl ${light ? "text-[#2b211a]/70" : "text-ink-soft/80"}`}>{description}</p>}
        </div>
    );
}
