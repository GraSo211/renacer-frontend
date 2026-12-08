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
                <span className={light ? "text-sm font-medium text-[#8a5d26]" : "text-xs font-medium text-amber-300"}>
                    {eyebrow}
                </span>
            )}
            <h2 className={`font-serif text-4xl sm:text-5xl ${light ? "text-[#2b211a]" : "text-white"}`}>{title}</h2>
            {description && <p className={`max-w-xl ${light ? "text-[#2b211a]/70" : "text-ink-soft/80"}`}>{description}</p>}
        </div>
    );
}
