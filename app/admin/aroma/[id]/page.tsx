import { getFragranceById } from "@/actions/fragrances/getFragranceById";
import { FragranceForm } from "@/components/adminComponents/fragrancesComponents/FragranceForm";
import {  redirect } from "next/navigation";
import React from "react";

interface Aroma{
    id: number;
    name: string;
    description: string;
    image: string;
}
interface Response {
    ok: boolean;
    fragrance?: Aroma;
}

interface Props {
    params: Promise<{ id: string }>;
}

export default async function page({ params }: Props) {
    const { id } = await params;

    const response: Response = await getFragranceById(id==="new"?0:Number(id));
    if (!response.ok && id !== "new") {
        redirect("/admin/aromas");
    }

    const title = id === "new" ? "Nuevo Aroma" : "Editar Aroma";

    const fragrance = response.fragrance;
    return (
        <main>
            <div className="py-2 px-5">
                <h1 className={`font-bold text-2xl 2xl:text-4xl   `}>{title}</h1>
                <FragranceForm fragrance={fragrance} ></FragranceForm>
            </div>
        </main>
    );
}
