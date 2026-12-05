import { PageHeading } from "@/components/ui/PageHeading";
import { getPaginatedFragrances } from "@/actions/fragrances/getPaginatedFragrances";

import { auth } from "@/auth.config";
import Pagination from "@/components/utilComponents/Pagination";

import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata = {
    title: "Pedidos",
};

interface AromaPageable {
    content: Aroma[];
    pageable: undefined;
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: undefined;
    numberOfElements: number;
    first: boolean;
    empty: boolean;
}

interface Res {
    fragrances?: AromaPageable;
    ok: boolean;
}

interface Aroma{
    id: number;
    name: string;
    description: string;
    image: string;
}

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function page({ searchParams }: Props) {
    const size = 10;
    const page = (await searchParams).page ?? 0;
    const res: Res = await getPaginatedFragrances(size, Number(page));
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        redirect("/auth/login");
    }
    const fragrances: AromaPageable = res.fragrances!;
    return (
        <main className="flex flex-col gap-5">
            <div className="flex justify-between items-center">
                <PageHeading eyebrow="Administración" title="Aromas" className="mb-0" />
                <Link href={"/admin/aroma/new"} className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-amber-400 px-6 py-2.5 font-semibold text-[color:var(--button-on-amber)] transition-colors hover:bg-amber-300">
                    Nuevo Aroma
                </Link>
            </div>

            <div className="flex flex-col h-full items-center gap-3 overflow-x-auto rounded-card bg-night-card p-4 shadow-soft border border-cream-200">
                <table className="min-w-full">
                    <thead className="bg-cream-100 border-b border-cream-200">
                        <tr>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Imagen</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Nombre</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Descripción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fragrances.content.map((fragrance) => (
                            <tr key={fragrance.id} className="border-b border-white/5 transition duration-300 ease-in-out hover:bg-white/[0.03]">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <Link href={`/admin/aroma/${fragrance.id}`}>
                                        <Image width={1000} height={1000} src={fragrance.image} alt={fragrance.name} className="object-cover h-20 w-20 rounded-lg" />
                                    </Link>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-ink">
                                    <Link className="hover:underline hover:text-amber-300" href={`/admin/aroma/${fragrance.id}`}>
                                        {fragrance.name}
                                    </Link>
                                </td>
                                <td className="text-sm text-ink-soft px-6 py-4">{fragrance.description}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Pagination totalPages={fragrances.totalPages} firstPage={fragrances.first} lastPage={fragrances.last} />
            </div>
        </main>
    );
}
