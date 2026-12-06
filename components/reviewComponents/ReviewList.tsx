"use client";

import { useState, useTransition } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import type { Review, ReviewPage } from "@/types/review";
import { getProductReviews } from "@/actions/reviews/getProductReviews";
import { deleteReview } from "@/actions/reviews/deleteReview";
import { Button } from "@/components/ui/Button";
import { Stars } from "./Stars";
import { REVIEW_DELETED_EVENT } from "./events";

interface Props {
    productId: string;
    slug: string;
    initialPage: ReviewPage;
}

const dateFormat = new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "long", year: "numeric" });

export function ReviewList({ productId, slug, initialPage }: Props) {
    const { data: session } = useSession();
    const router = useRouter();
    const [extra, setExtra] = useState<Review[]>([]);
    const [pageNumber, setPageNumber] = useState(initialPage.number);
    const [last, setLast] = useState(initialPage.last);
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    // La primera página viene del servidor (se actualiza con router.refresh); las siguientes se suman acá.
    const reviews = [...initialPage.content, ...extra.filter((r) => !initialPage.content.some((i) => i.id === r.id))];

    if (reviews.length === 0) return null;

    const loadMore = () =>
        startTransition(async () => {
            const res = await getProductReviews(productId, pageNumber + 1);
            if (!res.ok) {
                setError("No se pudieron cargar más reseñas.");
                return;
            }
            setExtra((prev) => [...prev, ...res.reviews.content]);
            setPageNumber(res.reviews.number);
            setLast(res.reviews.last);
        });

    const remove = (review: Review) =>
        startTransition(async () => {
            if (!confirm("¿Borrar esta reseña?")) return;
            const res = await deleteReview(review.id, slug);
            if (!res.ok) {
                setError(res.message);
                return;
            }
            setExtra((prev) => prev.filter((r) => r.id !== review.id));
            if (review.userId === session?.user?.id) {
                // El formulario vuelve a ofrecer reseñar.
                window.dispatchEvent(new CustomEvent(REVIEW_DELETED_EVENT, { detail: { productId } }));
            }
            router.refresh();
        });

    return (
        <div>
            <ul className="divide-y divide-cream-300">
                {reviews.map((review) => {
                    const mine = session?.user?.id === review.userId;
                    const canDelete = mine || session?.user?.role === "ADMIN";
                    return (
                        <li key={review.id} className="py-5 first:pt-0">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                <Stars rating={review.rating} size={16} />
                                <span className="sr-only">{review.rating} de 5 estrellas</span>
                                <span className="font-semibold text-ink">{review.authorName}</span>
                                {mine && <span className="text-xs text-ink-soft">(vos)</span>}
                                <span className="rounded-full bg-sage-300/30 px-2 py-0.5 text-xs font-medium text-ink">Compra verificada</span>
                                <time dateTime={review.createdAt} className="ml-auto text-sm text-ink-soft">
                                    {dateFormat.format(new Date(review.createdAt))}
                                </time>
                            </div>
                            {review.comment && <p className="mt-2 whitespace-pre-line leading-relaxed text-ink-soft">{review.comment}</p>}
                            {canDelete && (
                                <button
                                    type="button"
                                    onClick={() => remove(review)}
                                    disabled={isPending}
                                    className="mt-2 text-sm text-terracotta-600 underline-offset-4 hover:underline disabled:opacity-60"
                                >
                                    Borrar reseña
                                </button>
                            )}
                        </li>
                    );
                })}
            </ul>
            {error && (
                <p role="alert" className="mt-2 text-sm font-medium text-terracotta-600">
                    {error}
                </p>
            )}
            {!last && (
                <Button variant="outline" size="sm" className="mt-4" onClick={loadMore} loading={isPending}>
                    Ver más reseñas
                </Button>
            )}
        </div>
    );
}
