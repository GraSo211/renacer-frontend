"use client";

import Link from "next/link";
import { useTransition } from "react";
import { deleteReviewAsAdmin } from "@/actions/reviews/deleteReviewAsAdmin";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import type { AdminReview } from "@/types/review";

const dateFormat = new Intl.DateTimeFormat("es-AR", { dateStyle: "medium" });

export function ReviewsTable({ reviews }: { reviews: AdminReview[] }) {
    const toast = useToast();
    const [pending, startTransition] = useTransition();

    const remove = (review: AdminReview) => {
        if (!confirm(`¿Borrar la reseña de ${review.authorName} sobre «${review.productName}»?`)) return;
        startTransition(async () => {
            const res = await deleteReviewAsAdmin(review.id, review.productSlug);
            if (res.ok) toast("success", "Reseña borrada.");
            else toast("error", res.message);
        });
    };

    return (
        <table className="min-w-full">
            <thead className="border-b border-cream-200 bg-cream-100">
                <tr>
                    {["Producto", "Autor", "Puntaje", "Comentario", "Fecha", ""].map((h) => (
                        <th key={h} scope="col" className="px-6 py-4 text-left text-sm font-semibold text-ink">
                            {h || <span className="sr-only">Acciones</span>}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {reviews.length === 0 && (
                    <tr>
                        <td colSpan={6} className="px-6 py-10 text-center text-sm text-ink-soft">
                            No hay reseñas para mostrar.
                        </td>
                    </tr>
                )}
                {reviews.map((r) => (
                    <tr key={r.id} className="border-b border-white/5 transition hover:bg-white/[0.03]">
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-bold text-ink">
                            <Link href={`/producto/${r.productSlug}`} className="hover:text-amber-300 hover:underline">
                                {r.productName}
                            </Link>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-ink-soft">{r.authorName}</td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-amber-300">
                            <span aria-label={`${r.rating} de 5`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                        </td>
                        <td className="max-w-md px-6 py-4 text-sm text-ink-soft">{r.comment ?? <span className="text-ink-soft/50">Sin comentario</span>}</td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-ink-soft">{dateFormat.format(new Date(r.createdAt))}</td>
                        <td className="px-6 py-4">
                            <Button variant="danger" size="sm" disabled={pending} onClick={() => remove(r)}>
                                Borrar
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
