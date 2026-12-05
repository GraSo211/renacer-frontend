"use client";

import DragAndDrop from "@/components/utilComponents/DragAndDrop";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import { FileWithPath } from "react-dropzone";
import { useRouter } from "next/navigation";

import { updateFragrance } from "@/actions/fragrances/updateFragrance";
import { createFragrance } from "@/actions/fragrances/createFragrance";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface Props {
    fragrance?: Aroma;
}

interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
    intention?: string | null;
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
        <form onSubmit={handleSubmit(onSubmit)} className="grid px-5 mb-16 grid-cols-1 sm:px-0 sm:grid-cols-2 gap-6">
            {/* Textos */}
            <div className="w-full flex flex-col gap-4">
                <Field label="Nombre" htmlFor="name" required>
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

                <Field
                    label="Intención (opcional)"
                    htmlFor="intention"
                    hint="Se muestra en la portada, en «¿Qué querés atraer hoy?», solo si el aroma tiene productos. Usá una frase corta (hasta unos 40 caracteres) para que se vea completa en el celular."
                >
                    <Input id="intention" maxLength={120} placeholder="Calma · para volver a vos" {...register("intention")} />
                </Field>

                <Button
                    type="submit"
                    disabled={!isValid || ((files === null || files?.length < 1) && !fragrance?.image)}
                    className="w-full"
                >
                    Guardar
                </Button>
                <span className="font-semibold text-ink">{message}</span>
            </div>

            {/* Imagen */}
            <div className="w-full flex flex-col gap-2">
                <span className="text-sm font-semibold text-ink">Imagen</span>
                <span className="text-sm font-medium text-ink-soft/70">*1 sola imagen</span>
                <span className="text-sm font-medium text-ink-soft/70">Subir una imagen reemplazará a la actual.</span>
                <DragAndDrop options={{ accept: { "image/png": [], "image/jpeg": [] }, maxFiles: 1, maxSize: 5242880 }} setFiles={setFiles} />
                {fragrance && (
                    <div className="flex flex-wrap gap-3 mt-2">
                        <div className="flex flex-col">
                            <Image src={fragrance.image} height={1000} width={1000} alt={fragrance.name} className="w-48 rounded-lg object-cover" />
                        </div>
                    </div>
                )}
            </div>
        </form>
    );
};
