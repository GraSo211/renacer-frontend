"use client";

import { useWatch, type Control, type UseFormRegister, type UseFormSetValue } from "react-hook-form";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { arLocalInputToIso, formatShortDate, isoToArLocalInput } from "@/lib/productPromo";
import type { ProductFormValues } from "./productFormTypes";

interface Props {
    control: Control<ProductFormValues>;
    register: UseFormRegister<ProductFormValues>;
    setValue: UseFormSetValue<ProductFormValues>;
}

export function NewFields({ control, register, setValue }: Props) {
    const newUntil = useWatch({ control, name: "newUntil" });
    const iso = arLocalInputToIso(newUntil);
    const isNew = !!iso && new Date(iso).getTime() > Date.now();

    return (
        <>
            <p className="text-sm text-ink" aria-live="polite">
                {isNew ? (
                    <>
                        Se muestra como <span className="font-semibold text-amber-600">nuevo</span> hasta el {formatShortDate(iso!)}.
                    </>
                ) : (
                    "No se muestra como nuevo."
                )}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <Field label="Nuevo hasta" htmlFor="newUntil" hint="Por defecto, 30 días desde el alta." className="flex-1">
                    <Input id="newUntil" type="datetime-local" {...register("newUntil")} />
                </Field>
                {isNew && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setValue("newUntil", isoToArLocalInput(new Date().toISOString()), { shouldDirty: true })}
                    >
                        Quitar de novedades
                    </Button>
                )}
            </div>
        </>
    );
}
