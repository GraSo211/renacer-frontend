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
        <main className="flex  flex-col p-4 gap-5">
            <div className=" flex justify-between items-center ">
                <h1 className={`font-bold text-2xl 2xl:text-4xl   `}>Aromas</h1>
                <span>
                    <Link href={"/admin/aroma/new"} className=" bg-blue-500 hover:bg-blue-600 p-3 rounded-sm text-white font-semibold">
                        Nuevo Aroma
                    </Link>
                </span>
            </div>

            <div className=" flex flex-col h-full items-center gap-3">
                <table className="min-w-full  ">
                    <thead className="bg-gray-200 border-b">
                        <tr>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Imagen
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Nombre
                            </th>

                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Descripcion
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {fragrances.content.map((fragrance) => (
                            <tr key={fragrance.id} className="bg-white border-b transition duration-300 ease-in-out hover:bg-gray-100">
                                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                                    <Link href={`/admin/aroma/${fragrance.id}`}>
                                        <Image width={1000} height={1000} src={fragrance.image} alt={fragrance.name} className="object-cover h-20 w-20"></Image>
                                    </Link>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 ">
                                    <Link className="hover:underline" href={`/admin/aroma/${fragrance.id}`}>
                                        {fragrance.name}
                                    </Link>
                                </td>

                                <td className="text-sm text-gray-900 font-light px-6 py-4 ">{fragrance.description}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Pagination totalPages={fragrances.totalPages} firstPage={fragrances.first} lastPage={fragrances.last}></Pagination>
            </div>
        </main>
    );
}
