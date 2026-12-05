import { ReactNode } from "react";
import { clsx } from "clsx";

type BadgeTone = "sage" | "terracotta" | "amber" | "neutral";

interface BadgeProps {
    tone?: BadgeTone;
    className?: string;
    children: ReactNode;
}

const tones: Record<BadgeTone, string> = {
    sage: "bg-sage-100 text-sage-700",
    terracotta: "bg-terracotta-100 text-[color:var(--badge-terracotta-text)]",
    amber: "bg-amber-400/15 text-amber-200",
    neutral: "bg-cream-200 text-ink-soft",
};

export function Badge({ tone = "neutral", className, children }: BadgeProps) {
    return (
        <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", tones[tone], className)}>
            {children}
        </span>
    );
}
