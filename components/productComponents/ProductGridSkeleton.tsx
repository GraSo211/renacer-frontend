interface Props {
    count?: number;
}

export function ProductGridSkeleton({ count = 6 }: Props) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8" aria-hidden="true">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="animate-pulse overflow-hidden rounded-card bg-night-card shadow-soft">
                    <div className="aspect-square w-full bg-cream-200"></div>
                    <div className="flex flex-col gap-2 p-4">
                        <div className="h-4 w-3/4 rounded-full bg-cream-200"></div>
                        <div className="h-5 w-1/3 rounded-full bg-cream-200"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}
