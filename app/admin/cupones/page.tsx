import { getCoupons } from "@/actions/coupons/getCoupons";
import { CouponManager } from "@/components/adminComponents/couponsComponents/CouponManager";
import { PageHeading } from "@/components/ui/PageHeading";
import Pagination from "@/components/utilComponents/Pagination";

export const metadata = {
    title: "Cupones",
};

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ searchParams }: Props) {
    const page = Number((await searchParams).page ?? 0) || 0;
    const res = await getCoupons(10, page);

    return (
        <main className="flex flex-col gap-5">
            <PageHeading
                eyebrow="Administración"
                title="Cupones"
                description="Códigos de descuento que los clientes ingresan al generar el pedido. El porcentaje se aplica al precio de cada producto."
                className="mb-0"
            />
            {res.ok ? (
                <>
                    <CouponManager coupons={res.coupons.content} />
                    <Pagination totalPages={res.coupons.totalPages} firstPage={res.coupons.first} lastPage={res.coupons.last} />
                </>
            ) : (
                <p role="alert" className="font-semibold text-terracotta-600">
                    No se pudieron cargar los cupones. Probá de nuevo en un rato.
                </p>
            )}
        </main>
    );
}
