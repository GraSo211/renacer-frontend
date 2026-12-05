import { PageHeading } from "@/components/ui/PageHeading";
import { getProductBySlug } from "@/actions/products/getProductBySlug";
import { ProductForm } from "@/components/adminComponents/productsComponents/ProductForm";
import {  redirect } from "next/navigation";
import React from "react";

interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    images: string[];
    slug: string;
}

interface Response {
    ok: boolean;
    product?: Product;
}

interface Props {
    params: Promise<{ slug: string }>;
}

export default async function page({ params }: Props) {
    const { slug } = await params;
    const response: Response = await getProductBySlug(slug);
    if (!response.ok && slug !== "new") {
        redirect("/admin/productos");
    }

    const title = slug === "new" ? "Nuevo Producto" : "Editar Producto";

    const product = response.product;
    return (
        <main>
            <div className="py-2 px-5">
                <PageHeading eyebrow="Administración" title={title} className="mb-2" />
                <ProductForm product={product} />
            </div>
        </main>
    );
}
