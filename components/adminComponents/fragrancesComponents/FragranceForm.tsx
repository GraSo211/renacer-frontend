"use client";

import DragAndDrop from "@/components/utilComponents/DragAndDrop";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import clsx from "clsx";
import { FileWithPath } from "react-dropzone";
import { useRouter } from "next/navigation";

import { updateFragrance } from "@/actions/fragrances/updateFragrance";
import { createFragrance } from "@/actions/fragrances/createFragrance";

interface Props {
    fragrance?: Aroma;
}

interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

export const FragranceForm = ({ fragrance }: Props) => {
    const [files, setFiles] = useState<null | readonly FileWithPath[]>(null);
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { isValid },
    } = useForm<Aroma>({
        defaultValues: { ...fragrance },
    });

    const router = useRouter();

    const onSubmit = async (data: Aroma) => {
        if (fragrance?.id) {
            //actualizar aroma
            const formData = new FormData();
            formData.append("fragranceModel", new Blob([JSON.stringify(data)], { type: "application/json" }));
            if (files && files.length > 0) {
                files.forEach((file) => {
                    formData.append("image", file);
                });
            }

            const res = await updateFragrance(fragrance.id, formData);
            if (res.ok) {
                setMessage("Aroma Actualizado con éxito.");
                router.replace("/admin/aromas");
            } else {
                setMessage("Error al actualizar aroma.");
            }
        } else {
            //crear aroma
            const formData = new FormData();
            formData.append("fragranceModel", new Blob([JSON.stringify(data)], { type: "application/json" }));
            if (files && files.length > 0) {
                files.forEach((file) => {
                    formData.append("image", file);
                });
            }

            const res = await createFragrance(formData);
            if (res.ok) {
                setMessage("Aroma creado con éxito.");
                router.replace("/admin/aromas");
            } else {
                setMessage("Error al crear aroma.");
            }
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

                <button
                    disabled={!isValid || ((files === null || files?.length < 1) && !fragrance?.image)}
                    type="submit"
                    className={clsx(" rounded-sm p-3 text-white font-semibold    w-full", {
                        "bg-gray-500": !isValid || ((files === null || files?.length < 1) && !fragrance?.image),
                        "bg-blue-500 hover:bg-blue-600 cursor-pointer": isValid && ((files !== null && files.length === 1) || fragrance?.image),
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
                    <div className="flex  flex-col mb-2">
                        <span>Imagen</span>
                        <span className="text-sm font-medium ">*1 sola imagen</span>
                        <span className="text-sm font-medium ">Subir una imagen reemplazara a la actual.</span>
                        <DragAndDrop options={{ accept: { "image/png": [], "image/jpeg": [] }, maxFiles: 1, maxSize: 5242880 }} setFiles={setFiles}></DragAndDrop>
                        {fragrance && (
                            <div className="flex flex-wrap gap-3 mt-2">
                            

                                <div className="flex flex-col ">
                                    <Image src={fragrance.image} height={1000} width={1000} alt={fragrance.name} className="w-48 rounded-sm "></Image>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </form>
    );
};
