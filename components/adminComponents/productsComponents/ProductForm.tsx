"use client";

import DragAndDrop from "@/components/utilComponents/DragAndDrop";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import clsx from "clsx";
import { FileWithPath } from "react-dropzone";
import { createProduct } from "@/actions/products/createProduct";
import { useRouter } from "next/navigation";
import { updateProduct } from "@/actions/products/updateProduct";
import { deleteImageOnProduct } from "@/actions/products/deleteImageOnProduct";
import { getFragrances } from "@/actions/fragrances/getFragrances";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { FormSection } from "./FormSection";
import { SaleFields } from "./SaleFields";
import { NewFields } from "./NewFields";
import type { ProductFormValues } from "./productFormTypes";
import { arLocalInputToIso, defaultNewUntil, isoToArLocalInput } from "@/lib/productPromo";
import { Button } from "@/components/ui/Button";
import type { Fragrance, Product as ProductType } from "@/types/product";

interface Props {
    product?: ProductType;
}

export const ProductForm = ({ product }: Props) => {
    const [files, setFiles] = useState<null | readonly FileWithPath[]>(null);
    const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
    const [messageImage, setMessageImage] = useState("");
    const [fragrances, setFragrances] = useState<Fragrance[]>([]);
    const [selectedFragrances, setSelectedFragrances] = useState<number[]>([]);

    const {
        register,
        handleSubmit,
        control,
        setValue,
        formState: { errors, isValid, isSubmitting },
    } = useForm<ProductFormValues>({
        mode: "onChange",
        defaultValues: {
            name: product?.name ?? "",
            description: product?.description ?? "",
            price: product?.price ?? 0,
            category: product?.category ?? "",
            stock: product?.stock ?? 0,
            featured: product?.featured ?? false,
            onSaleEnabled: product?.salePrice != null,
            salePrice: product?.salePrice ?? null,
            saleStartsAt: isoToArLocalInput(product?.saleStartsAt),
            saleEndsAt: isoToArLocalInput(product?.saleEndsAt),
            newUntil: isoToArLocalInput(product?.newUntil ?? defaultNewUntil(product?.created_at)),
        },
    });

    const router = useRouter();

    useEffect(() => {
        getFragrances().then((res) => {
            if (res.ok && res.fragrances) setFragrances(res.fragrances);
        });
        if (product?.fragrances) {
            setSelectedFragrances(product.fragrances.map((f) => f.id));
        }
    }, [product]);

    const toggleFragrance = (id: number) => {
        setSelectedFragrances((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
    };

    const totalImages = (product?.images.length ?? 0) + (files?.length ?? 0);
    const missingImages = totalImages < 2;
    const disabledReason = missingImages ? "Faltan imágenes: mínimo 2." : !isValid ? "Revisá los campos marcados." : null;

    const onSubmit = async (data: ProductFormValues) => {
        setMessage(null);
        // Sin oferta se limpian precio y fechas, así una oferta anterior deja de aplicar.
        const onSale = data.onSaleEnabled;
        const payload = {
            name: data.name,
            description: data.description,
            category: data.category,
            featured: data.featured,
            price: Number(data.price),
            stock: Number(data.stock),
            salePrice: onSale ? Number(data.salePrice) : null,
            saleStartsAt: onSale ? arLocalInputToIso(data.saleStartsAt) : null,
            saleEndsAt: onSale ? arLocalInputToIso(data.saleEndsAt) : null,
            newUntil: arLocalInputToIso(data.newUntil),
            fragranceIds: selectedFragrances,
        };

        const formData = new FormData();
        formData.append("productModel", new Blob([JSON.stringify(payload)], { type: "application/json" }));
        if (product?.id) formData.append("imagesProduct", JSON.stringify(product.images));
        files?.forEach((file) => formData.append("images", file));

        const res = product?.id ? await updateProduct(product.id, formData, product.slug) : await createProduct(formData);
        if (res.ok) {
            setMessage({ tone: "ok", text: product?.id ? "Producto actualizado." : "Producto creado." });
            router.replace("/admin/productos");
        } else {
            const fallback = product?.id ? "No se pudo actualizar el producto." : "No se pudo crear el producto.";
            setMessage({ tone: "error", text: res.message ?? fallback });
        }
    };

    const deleteImage = async (url: string) => {
        if (product?.images.length === 2) {
            setMessageImage("Debe tener al menos 3 imagenes antes de poder eliminar una.");
            return;
        }
        const res = await deleteImageOnProduct(product!.id, url, product!.slug);
        if (!res.ok) {
            setMessageImage("Ocurrio un error al eliminar la imagen.");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="grid px-5 mb-16 grid-cols-1 sm:px-0 lg:grid-cols-2 gap-6" noValidate>
            <div className="w-full flex flex-col gap-6">
                <FormSection title="Información">
                    <Field label="Nombre" htmlFor="name" required error={errors.name && "Ingresá el nombre"}>
                        <Input id="name" invalid={!!errors.name} {...register("name", { required: true })} />
                    </Field>

                    <Field label="Descripción" htmlFor="description" required error={errors.description && "Ingresá la descripción"}>
                        <textarea
                            id="description"
                            rows={5}
                            className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-3 text-ink focus-visible:outline-3 focus-visible:outline-amber-400"
                            {...register("description", { required: true })}
                        ></textarea>
                    </Field>

                    <Field label="Categoría" htmlFor="category" required error={errors.category && "Elegí una categoría"}>
                        <Select id="category" {...register("category", { required: true })}>
                            <option value="">[Seleccione]</option>
                            <option value="MOLDE">Molde</option>
                            <option value="ENVASE">Envase</option>
                        </Select>
                    </Field>
                </FormSection>

                <FormSection title="Precio y stock">
                    <div className="grid grid-cols-2 gap-4">
                        <Field label="Precio" htmlFor="price" required error={errors.price && "Ingresá un precio mayor a 0"}>
                            <Input
                                id="price"
                                type="number"
                                step="0.01"
                                min="0"
                                invalid={!!errors.price}
                                {...register("price", { required: true, validate: (v) => Number(v) > 0, deps: ["salePrice"] })}
                            />
                        </Field>
                        <Field label="Stock" htmlFor="stock" required error={errors.stock && "Ingresá el stock (0 o más)"}>
                            <Input id="stock" type="number" min="0" invalid={!!errors.stock} {...register("stock", { required: true, min: 0 })} />
                        </Field>
                    </div>
                </FormSection>

                <FormSection title="Oferta" description="Programá un precio especial con fecha de inicio y fin. Vence sola.">
                    <SaleFields product={product} control={control} register={register} errors={errors} />
                </FormSection>

                <FormSection title="Novedad" description="Los productos nuevos llevan la etiqueta NUEVO y aparecen en Novedades.">
                    <NewFields control={control} register={register} setValue={setValue} />
                </FormSection>

                <FormSection title="Visibilidad">
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-cream-300 bg-cream-50 px-4 py-3">
                        <input type="checkbox" className="h-5 w-5 accent-amber-500" {...register("featured")} />
                        <span className="font-semibold text-ink">Destacado en la página de inicio</span>
                    </label>
                </FormSection>

                <FormSection title="Aromas">
                    <div className="flex flex-wrap gap-2">
                        {fragrances.map((f) => {
                            const active = selectedFragrances.includes(f.id);
                            return (
                                <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => toggleFragrance(f.id)}
                                    aria-pressed={active}
                                    className={clsx(
                                        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                                        active
                                            ? "border-amber-500 bg-amber-500 text-white"
                                            : "border-cream-300 bg-cream-50 text-ink hover:bg-cream-200"
                                    )}
                                >
                                    {f.name}
                                </button>
                            );
                        })}
                        {fragrances.length === 0 && <span className="text-sm text-ink-soft/70">No hay aromas disponibles.</span>}
                    </div>
                </FormSection>

                <div className="flex flex-col gap-2">
                    <Button type="submit" disabled={!!disabledReason || isSubmitting} loading={isSubmitting} className="w-full">
                        Guardar
                    </Button>
                    {disabledReason && <p className="text-sm text-ink-soft/80">{disabledReason}</p>}
                    <div role="status" aria-live="polite">
                        {message && (
                            <p className={clsx("font-semibold", message.tone === "ok" ? "text-sage-700" : "text-terracotta-600")}>{message.text}</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Fotos */}
            <div className="w-full flex flex-col gap-4">
                <div className="flex flex-col gap-2 rounded-card border border-cream-300 bg-cream-50/40 p-5">
                    <h2 className="text-base font-semibold text-ink">Imágenes</h2>
                    <p className="text-sm text-ink-soft/80">
                        Mínimo 2 imágenes (PNG o JPG, hasta 5 MB). {totalImages > 0 && `Cargadas: ${totalImages}.`}
                    </p>
                    <DragAndDrop options={{ accept: { "image/png": [], "image/jpeg": [] }, maxFiles: 5, maxSize: 5242880 }} setFiles={setFiles} />
                    {product && (
                        <div className="flex flex-wrap gap-3 mt-2">
                            <span className="w-full font-semibold text-terracotta-600">{messageImage}</span>
                            {product.images.map((image) => (
                                <div key={image} className="flex flex-col">
                                    <Image src={image} height={1000} width={1000} alt={product.name} className="w-48 rounded-t-lg object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => deleteImage(image)}
                                        className="rounded-b-lg bg-terracotta-600 p-2 text-white font-semibold hover:bg-terracotta-700 cursor-pointer"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </form>
    );
};
