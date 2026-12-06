import { getProductReviews } from "@/actions/reviews/getProductReviews";
import { Stars } from "./Stars";
import { ReviewForm } from "./ReviewForm";
import { ReviewList } from "./ReviewList";

interface Props {
    productId: string;
    slug: string;
    rating?: number | null;
    reviewCount?: number | null;
}

export async function ProductReviews({ productId, slug, rating, reviewCount }: Props) {
    const res = await getProductReviews(productId);
    const page = res.ok ? res.reviews : null;
    const count = reviewCount ?? page?.totalElements ?? 0;

    return (
        <section id="resenas" aria-labelledby="resenas-titulo" className="col-span-full scroll-mt-24 py-6">
            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                <div>
                    <h2 id="resenas-titulo" className="font-serif text-3xl text-ink">
                        Reseñas
                    </h2>
                    {count > 0 && rating != null ? (
                        <div className="mt-3 flex items-center gap-3">
                            <span className="font-serif text-4xl text-ink">{rating.toFixed(1)}</span>
                            <div>
                                <Stars rating={rating} />
                                <p className="text-sm text-ink-soft">
                                    <span className="sr-only">Promedio {rating.toFixed(1)} de 5, </span>
                                    {count} {count === 1 ? "reseña" : "reseñas"}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <p className="mt-3 text-ink-soft">Todavía no hay reseñas. ¡Si lo compraste, contanos qué te pareció!</p>
                    )}

                    <div className="mt-6">
                        <ReviewForm productId={productId} slug={slug} />
                    </div>
                </div>

                <div>
                    {!page ? (
                        <p className="text-ink-soft">No se pudieron cargar las reseñas.</p>
                    ) : (
                        <ReviewList productId={productId} slug={slug} initialPage={page} />
                    )}
                </div>
            </div>
        </section>
    );
}
