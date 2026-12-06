"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { IoStar, IoStarOutline } from "react-icons/io5";
import { clsx } from "clsx";
import { getMyReview } from "@/actions/reviews/getMyReview";
import { saveReview } from "@/actions/reviews/saveReview";
import { Button } from "@/components/ui/Button";
import type { Review } from "@/types/review";
import { REVIEW_DELETED_EVENT } from "./events";

interface Props {
    productId: string;
    slug: string;
}

const MAX_COMMENT = 1000;
const LABELS = ["", "Malo", "Regular", "Bueno", "Muy bueno", "Excelente"];

export function ReviewForm({ productId, slug }: Props) {
    const { status } = useSession();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [canReview, setCanReview] = useState(false);
    const [existing, setExisting] = useState<Review | null>(null);
    const [editing, setEditing] = useState(false);
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState("");
    const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        if (status !== "authenticated") {
            setLoading(status === "loading");
            return;
        }
        let cancelled = false;
        getMyReview(productId).then((res) => {
            if (cancelled) return;
            if (res.ok) {
                setCanReview(res.canReview);
                setExisting(res.review);
                if (res.review) {
                    setRating(res.review.rating);
                    setComment(res.review.comment ?? "");
                }
            }
            setLoading(false);
        });
        return () => {
            cancelled = true;
        };
    }, [status, productId]);

    useEffect(() => {
        const onDeleted = (e: Event) => {
            if ((e as CustomEvent<{ productId: string }>).detail?.productId !== productId) return;
            setExisting(null);
            setEditing(false);
            setRating(0);
            setComment("");
            setMessage(null);
        };
        window.addEventListener(REVIEW_DELETED_EVENT, onDeleted);
        return () => window.removeEventListener(REVIEW_DELETED_EVENT, onDeleted);
    }, [productId]);

    if (loading) return null;

    if (status !== "authenticated") {
        return (
            <p className="text-sm text-ink-soft">
                <Link href="/auth/login" className="font-semibold text-amber-300 underline-offset-4 hover:underline">
                    Iniciá sesión
                </Link>{" "}
                para dejar tu reseña si compraste este producto.
            </p>
        );
    }

    if (!canReview) {
        return <p className="text-sm text-ink-soft">Solo quienes compraron este producto pueden dejar una reseña.</p>;
    }

    if (existing && !editing) {
        return (
            <div className="rounded-card border border-cream-300 bg-cream-100 p-4">
                <p className="text-sm text-ink">Ya dejaste tu reseña. ¡Gracias!</p>
                {message?.ok && (
                    <p role="status" className="mt-1 text-sm text-ink-soft">
                        {message.text}
                    </p>
                )}
                <Button variant="outline" size="sm" className="mt-3" onClick={() => setEditing(true)}>
                    Editar mi reseña
                </Button>
            </div>
        );
    }

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (rating < 1) {
            setMessage({ ok: false, text: "Elegí una puntuación de 1 a 5 estrellas." });
            return;
        }
        startTransition(async () => {
            const res = await saveReview({ productId, slug, rating, comment });
            if (!res.ok) {
                setMessage({ ok: false, text: res.message });
                return;
            }
            setExisting(res.review);
            setEditing(false);
            setMessage({ ok: true, text: "Tu reseña quedó publicada." });
            router.refresh();
        });
    };

    const shown = hover || rating;

    return (
        <form onSubmit={submit} className="rounded-card border border-cream-300 bg-cream-100 p-4">
            <fieldset>
                <legend className="mb-1.5 text-sm font-semibold text-ink">{existing ? "Editá tu reseña" : "Tu puntuación"}</legend>
                <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
                    {[1, 2, 3, 4, 5].map((n) => (
                        <label
                            key={n}
                            className="cursor-pointer rounded text-amber-400 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-amber-400"
                            onMouseEnter={() => setHover(n)}
                        >
                            <input
                                type="radio"
                                name={`rating-${productId}`}
                                value={n}
                                checked={rating === n}
                                onChange={() => setRating(n)}
                                className="sr-only"
                            />
                            <span className="sr-only">
                                {n} {n === 1 ? "estrella" : "estrellas"} ({LABELS[n]})
                            </span>
                            {shown >= n ? <IoStar size={28} aria-hidden="true" /> : <IoStarOutline size={28} aria-hidden="true" />}
                        </label>
                    ))}
                    <span className="ml-2 text-sm text-ink-soft" aria-hidden="true">
                        {LABELS[shown]}
                    </span>
                </div>
            </fieldset>

            <label htmlFor={`review-comment-${productId}`} className="mb-1.5 mt-4 block text-sm font-semibold text-ink">
                Comentario <span className="font-normal text-ink-soft">(opcional)</span>
            </label>
            <textarea
                id={`review-comment-${productId}`}
                value={comment}
                maxLength={MAX_COMMENT}
                rows={4}
                onChange={(e) => setComment(e.target.value)}
                placeholder="¿Qué te pareció el aroma, la duración, la presentación?"
                className={clsx(
                    "w-full rounded-2xl border border-cream-300 bg-cream-50 px-4 py-3 text-ink placeholder:text-ink-soft/60 transition-colors focus:border-amber-400",
                    "focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2"
                )}
            />
            <p className="mt-1 text-right text-xs text-ink-soft/70">
                {comment.length}/{MAX_COMMENT}
            </p>

            {message && !message.ok && (
                <p role="alert" className="mt-1 text-sm font-medium text-terracotta-600">
                    {message.text}
                </p>
            )}

            <div className="mt-3 flex gap-2">
                <Button type="submit" size="sm" loading={isPending}>
                    {existing ? "Guardar cambios" : "Publicar reseña"}
                </Button>
                {existing && (
                    <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(false)}>
                        Cancelar
                    </Button>
                )}
            </div>
        </form>
    );
}
