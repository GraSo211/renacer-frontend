interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
    return (
        <div className="flex flex-col items-center gap-3 text-center">
            {eyebrow && (
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">{eyebrow}</span>
            )}
            <h2 className="text-3xl 2xl:text-4xl font-bold text-brown-800">{title}</h2>
            <span className="h-[3px] w-14 rounded-full bg-amber-400"></span>
            {description && <p className="max-w-xl text-ink-soft">{description}</p>}
        </div>
    );
}
