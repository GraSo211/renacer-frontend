import { getAdminReviews } from "@/actions/reviews/getAdminReviews";
import { AdminSearchForm } from "@/components/adminComponents/AdminSearchForm";
import { ReviewsTable } from "@/components/adminComponents/reviewsComponents/ReviewsTable";
import { PageHeading } from "@/components/ui/PageHeading";
import Pagination from "@/components/utilComponents/Pagination";

export const metadata = {
    title: "Reseñas",
};

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ searchParams }: Props) {
    const params = await searchParams;
    const page = Number(params.page ?? 0) || 0;
    const q = typeof params.q === "string" ? params.q : "";
    const rating = typeof params.rating === "string" ? params.rating : "";
    const res = await getAdminReviews(10, page, { q, rating });

    return (
        <main className="flex flex-col gap-5">
            <PageHeading
                eyebrow="Administración"
                title="Reseñas"
                description="Revisá lo que opinan los clientes y borrá las que no correspondan."
                className="mb-0"
            />
            <AdminSearchForm
                q={q}
                placeholder="Buscar por producto, autor o texto"
                resetHref="/admin/resenas"
                selects={[
                    {
                        name: "rating",
                        label: "Puntaje",
                        value: rating,
                        options: [
                            { value: "", label: "Todos los puntajes" },
                            ...[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} ${n === 1 ? "estrella" : "estrellas"}` })),
                        ],
                    },
                ]}
            />
            {res.ok ? (
                <div className="flex flex-col items-center gap-3 overflow-x-auto rounded-card border border-cream-200 bg-night-card p-4 shadow-soft">
                    <ReviewsTable reviews={res.reviews.content} />
                    <Pagination totalPages={res.reviews.totalPages} firstPage={res.reviews.first} lastPage={res.reviews.last} />
                </div>
            ) : (
                <p role="alert" className="font-semibold text-terracotta-600">
                    No se pudieron cargar las reseñas. Probá de nuevo en un rato.
                </p>
            )}
        </main>
    );
}
