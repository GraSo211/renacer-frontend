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
import { Button } from "@/components/ui/Button";
import type { Fragrance, Product as ProductType } from "@/types/product";

interface Props {
    product?: ProductType;
}

interface FormValues {
    name: string;
    description: string;
    price: number;
    category: string;
    stock: number;
    featured: boolean;
    badge: "NUEVO" | "OFERTA" | "";
    salePrice: number | null;
}

export const ProductForm = ({ product }: Props) => {
    const [files, setFiles] = useState<null | readonly FileWithPath[]>(null);
    const [message, setMessage] = useState("");
    const [messageImage, setMessageImage] = useState("");
    const [fragrances, setFragrances] = useState<Fragrance[]>([]);
    const [selectedFragrances, setSelectedFragrances] = useState<number[]>([]);

    const {
        register,
        handleSubmit,
        formState: { isValid },
    } = useForm<FormValues>({
        defaultValues: {
            name: product?.name ?? "",
            description: product?.description ?? "",
            price: product?.price ?? 0,
            category: product?.category ?? "",
            stock: product?.stock ?? 0,
            featured: product?.featured ?? false,
            badge: product?.badge ?? "",
            salePrice: product?.salePrice ?? null,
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

    const onSubmit = async (data: FormValues) => {
        const payload = {
            ...data,
            salePrice: data.salePrice ? Number(data.salePrice) : null,
            price: Number(data.price),
            stock: Number(data.stock),
            fragranceIds: selectedFragrances,
        };

        if (product?.id) {
            //actualizar producto
            const formData = new FormData();
            formData.append("productModel", new Blob([JSON.stringify(payload)], { type: "application/json" }));
            formData.append("imagesProduct", JSON.stringify(product.images));
            if (files && files.length > 0) {
                files.forEach((file) => {
                    formData.append("images", file);
                });
            }

            const res = await updateProduct(product.id, formData, product.slug);
            if (res.ok) {
                setMessage("Producto Actualizado con éxito");
                router.replace("/admin/productos");
            } else {
                setMessage("Error al actualizar producto");
            }
        } else {
            //crear producto
            const formData = new FormData();
            formData.append("productModel", new Blob([JSON.stringify(payload)], { type: "application/json" }));
            if (files && files.length > 0) {
                files.forEach((file) => {
                    formData.append("images", file);
                });
            }

            const res = await createProduct(formData);
            if (res.ok) {
                setMessage("Producto creado con éxito");
                router.replace("/admin/productos");
            } else {
                setMessage("Error al crear producto");
            }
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
        <form onSubmit={handleSubmit(onSubmit)} className="grid px-5 mb-16 grid-cols-1 sm:px-0 sm:grid-cols-2 gap-6">
            {/* Textos */}
            <div className="w-full flex flex-col gap-4">
                <Field label="Título" htmlFor="name" required>
                    <Input id="name" {...register("name", { required: true })} />
                </Field>

                <Field label="Descripción" htmlFor="description" required>
                    <textarea
                        id="description"
                        rows={5}
                        className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-3 text-ink focus-visible:outline-3 focus-visible:outline-amber-400"
                        {...register("description", { required: true })}
                    ></textarea>
                </Field>

                <div className="grid grid-cols-2 gap-4">
                    <Field label="Precio" htmlFor="price" required>
                        <Input id="price" type="number" step="0.01" min="0" {...register("price", { required: true, min: 0 })} />
                    </Field>
                    <Field label="Precio oferta" htmlFor="salePrice">
                        <Input id="salePrice" type="number" step="0.01" min="0" placeholder="Opcional" {...register("salePrice", { min: 0 })} />
                    </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Field label="Stock" htmlFor="stock" required>
                        <Input id="stock" type="number" min="0" {...register("stock", { required: true, min: 0 })} />
                    </Field>
                    <Field label="Categoría" htmlFor="category" required>
                        <Select id="category" {...register("category", { required: true })}>
                            <option value="">[Seleccione]</option>
                            <option value="MOLDE">Molde</option>
                            <option value="ENVASE">Envase</option>
                        </Select>
                    </Field>
                </div>

                <Field label="Etiqueta" htmlFor="badge">
                    <Select id="badge" {...register("badge")}>
                        <option value="">Sin etiqueta</option>
                        <option value="NUEVO">Nuevo</option>
                        <option value="OFERTA">Oferta</option>
                    </Select>
                </Field>

                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-cream-300 bg-cream-50 px-4 py-3">
                    <input type="checkbox" className="h-5 w-5 accent-amber-500" {...register("featured")} />
                    <span className="font-semibold text-ink">Destacado en la página de inicio</span>
                </label>

                <div className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-ink">Aromas</span>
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
                </div>

                <Button type="submit" disabled={!isValid || ((files === null || files?.length < 2) && product && product.images.length < 2)} className="w-full">
                    Guardar
                </Button>
                <span className="font-semibold text-ink">{message}</span>
            </div>

            {/* Fotos */}
            <div className="w-full flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-ink">Imágenes</span>
                    <span className="text-sm font-medium text-ink-soft/70">*Mínimo 2 imágenes</span>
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
