import { PageHeading } from "@/components/ui/PageHeading";
import { getProductBySlug } from "@/actions/products/getProductBySlug";
import { ProductForm } from "@/components/adminComponents/productsComponents/ProductForm";
import {  redirect } from "next/navigation";
import React from "react";
import { DeleteEntityButton } from "@/components/adminComponents/DeleteEntityButton";
import { deleteProduct } from "@/actions/products/deleteProduct";
import type { Product } from "@/types/product";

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
                <div className="flex items-start justify-between gap-3">
                    <PageHeading eyebrow="Administración" title={title} className="mb-2" />
                    {product && (
                        <DeleteEntityButton
                            label="Borrar producto"
                            confirmMessage={`¿Borrar «${product.name}»? También se borran sus reseñas y no se puede deshacer.`}
                            successMessage="Producto borrado."
                            redirectTo="/admin/productos"
                            action={deleteProduct.bind(null, product.id)}
                        />
                    )}
                </div>
                <ProductForm product={product} />
            </div>
        </main>
    );
}
