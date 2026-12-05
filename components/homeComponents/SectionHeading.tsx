interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
    return (
        <div className="flex flex-col items-center gap-3 text-center">
            {eyebrow && (
                <span className="text-xs font-medium text-amber-300">{eyebrow}</span>
            )}
            <h2 className="font-serif text-4xl text-white sm:text-5xl">{title}</h2>
            <span className="h-px w-12 bg-amber-400"></span>
            {description && <p className="max-w-xl text-ink-soft/80">{description}</p>}
        </div>
    );
}
