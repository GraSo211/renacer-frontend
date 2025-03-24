"use client";

import DragAndDrop from "@/components/utilComponents/DragAndDrop";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import clsx from "clsx";
import { FileWithPath } from "react-dropzone";
import { createProduct } from "@/actions/products/createProduct";
import { useRouter } from "next/navigation";
import { updateProduct } from "@/actions/products/updateProduct";
import { deleteImageOnProduct } from "@/actions/products/deleteImageOnProduct";

interface Props {
    product?: Product;
}

interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    images: string[];
    slug: string;
}

export const ProductForm = ({ product }: Props) => {
    const [files, setFiles] = useState<null | readonly FileWithPath[]>(null);
    const [message, setMessage] = useState("");
    const [messageImage, setMessageImage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { isValid },
    } = useForm<Product>({
        defaultValues: { ...product },
    });

    const router = useRouter();

    const onSubmit = async (data: Product) => {
        console.log(data);

        if (product?.id) {
            //actualizar producto
            const formData = new FormData();
            formData.append("productModel", new Blob([JSON.stringify(data)], { type: "application/json" }));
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
            formData.append("productModel", new Blob([JSON.stringify(data)], { type: "application/json" }));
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
        <form onSubmit={handleSubmit(onSubmit)} className="grid px-5 mb-16 grid-cols-1 sm:px-0 sm:grid-cols-2 gap-3">
            {/* Textos */}
            <div className="w-full">
                <div className="flex flex-col mb-2">
                    <span>Título</span>
                    <input type="text" className="p-2 border rounded-md bg-gray-200" {...register("name", { required: true })} />
                </div>

                <div className="flex flex-col mb-2">
                    <span>Descripción</span>
                    <textarea rows={5} className="p-2 border rounded-md bg-gray-200" {...register("description", { required: true })}></textarea>
                </div>

                <div className="flex flex-col mb-2">
                    <span>Precio</span>
                    <input type="number" className="p-2 border rounded-md bg-gray-200" {...register("price", { required: true, min: 0 })} />
                </div>

                <button
                    disabled={!isValid || ((files === null || files?.length < 2) && product && product.images.length < 2)}
                    type="submit"
                    className={clsx(" rounded-sm p-3 text-white font-semibold    w-full", {
                        "bg-gray-500": !isValid || ((files === null || files?.length < 2) && product && product.images.length < 2),
                        "bg-blue-500 hover:bg-blue-600 cursor-pointer": isValid && ((files !== null && files.length >= 2) || (product && product.images.length >= 2)),
                    })}
                >
                    Guardar
                </button>
                <span className="font-semibold ">{message}</span>
            </div>

            {/* Selector de tallas y fotos */}
            <div className="w-full">
                {/* As checkboxes */}
                <div className="flex flex-col">
                    <div className="flex flex-col mb-2">
                        <span>Categoria</span>
                        <select className="p-2 border rounded-md bg-gray-200" {...register("category", { required: true })}>
                            <option value="">[Seleccione]</option>
                            <option value="MOLDE">Molde</option>
                            <option value="ENVASE">Envase</option>
                        </select>
                    </div>

                    <div className="flex  flex-col mb-2">
                        <span>Imagenes</span>
                        <span className="text-sm font-medium ">*Minimo 2 imagenes</span>
                        <DragAndDrop options={{ accept: { "image/png": [], "image/jpeg": [] }, maxFiles: 5, maxSize: 5242880 }} setFiles={setFiles}></DragAndDrop>
                        {product && (
                            <div className="flex flex-wrap gap-3 mt-2">
                                <span className="w-full font-semibold text-red-500">{messageImage}</span>
                                {product.images.map((image) => (
                                    <div key={image} className="flex flex-col ">
                                        <Image src={image} height={1000} width={1000} alt={product.name} className="w-48 rounded-t-sm "></Image>
                                        <button type="button" onClick={() => deleteImage(image)} className="bg-red-500 rounded-b-sm p-2 text-white font-semibold hover:bg-red-600 cursor-pointer">
                                            Eliminar
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </form>
    );
};
