import { ReactNode } from "react";

interface EmptyStateProps {
    title: string;
    description?: string;
    action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-cream-300 bg-cream-50 px-6 py-16 text-center">
            <span className="grid h-16 w-16 place-content-center rounded-full bg-cream-200 text-amber-600">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8" aria-hidden="true">
                    <path d="M9 21h6v-9a1 1 0 0 0 -1 -1h-4a1 1 0 0 0 -1 1v9z" />
                    <path d="M12 3l1.465 1.638a2 2 0 1 1 -3.015 .099l1.55 -1.737z" />
                </svg>
            </span>
            <h3 className="text-xl font-bold text-brown-800">{title}</h3>
            {description && <p className="max-w-sm text-ink-soft">{description}</p>}
            {action && <div className="mt-2">{action}</div>}
        </div>
    );
}
