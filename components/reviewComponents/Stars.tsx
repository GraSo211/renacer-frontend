import { IoStar, IoStarHalf, IoStarOutline } from "react-icons/io5";
import { clsx } from "clsx";

interface Props {
    rating: number;
    size?: number;
    className?: string;
}

/** Estrellas de solo lectura (admite medias). El valor se anuncia aparte con texto. */
export function Stars({ rating, size = 18, className }: Props) {
    return (
        <span className={clsx("inline-flex items-center gap-0.5 text-amber-400", className)} aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) =>
                rating >= n ? (
                    <IoStar key={n} size={size} />
                ) : rating >= n - 0.5 ? (
                    <IoStarHalf key={n} size={size} />
                ) : (
                    <IoStarOutline key={n} size={size} />
                )
            )}
        </span>
    );
}
