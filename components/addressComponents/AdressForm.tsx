"use client";

import { PageHeading } from "@/components/ui/PageHeading";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { provincias } from "@/data/provincias-data";
import { useAddressStore } from "@/services/stores/address";
import { setUserAddress } from "@/actions/address/setUserAddress";
import { useSession } from "next-auth/react";
import { deleteUserAddress } from "@/actions/address/deleteUserAddress";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

interface FormInput {
    nombre: string;
    apellido: string;
    direccion: string;
    codigoPostal: string;
    ciudad: string;
    provincia: string;
    pais: string;
    telefono: string;
    recordarDireccion: boolean;
}

interface Address {
    nombre: string;
    apellido: string;
    direccion: string;
    codigoPostal: string;
    ciudad: string;
    provincia: string;
    pais: string;
    telefono: string;
}

interface Props {
    userStoredAdress?: Partial<Address>;
}

export default function AdressForm({}: Props) {
    const router = useRouter();
    useSession({ required: true });

    const setAddress = useAddressStore((state) => state.addAddress);
    const address = useAddressStore((state) => state.address);
    const {
        register,
        reset,
        handleSubmit,
        formState: { isValid },
    } = useForm<FormInput>({
        defaultValues: {
            recordarDireccion: false,
        },
    });

    useEffect(() => {
        if (address.nombre) {
            reset(address);
        }
    }, [reset, address]);

    const onSubmit = (data: FormInput) => {
        const { recordarDireccion, ...restoAddressForm } = data;

        setAddress(restoAddressForm);
        if (recordarDireccion) {
            setUserAddress(restoAddressForm);
        } else {
            deleteUserAddress();
        }

        router.replace("/checkout");
    };

    return (
        <div className="flex w-full max-w-[1000px] flex-col">
            <PageHeading eyebrow="Checkout" title="Dirección de entrega" className="mt-8" />

            <form className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5" onSubmit={handleSubmit(onSubmit)}>
                <Field label="Nombre" htmlFor="nombre" required>
                    <Input id="nombre" type="text" autoFocus {...register("nombre", { required: true })} />
                </Field>

                <Field label="Apellido" htmlFor="apellido" required>
                    <Input id="apellido" type="text" {...register("apellido", { required: true })} />
                </Field>

                <Field label="Dirección" htmlFor="direccion" required>
                    <Input id="direccion" type="text" {...register("direccion", { required: true })} />
                </Field>

                <Field label="Código postal" htmlFor="codigoPostal" required>
                    <Input id="codigoPostal" type="text" {...register("codigoPostal", { required: true })} />
                </Field>

                <Field label="Ciudad" htmlFor="ciudad" required>
                    <Input id="ciudad" type="text" {...register("ciudad", { required: true })} />
                </Field>

                <Field label="Provincia" htmlFor="provincia" required>
                    <Select id="provincia" {...register("provincia", { required: true })} defaultValue="">
                        <option value="">Elegí una provincia</option>
                        {provincias.map((provincia) => (
                            <option key={provincia.id} value={provincia.id}>
                                {provincia.nombre}
                            </option>
                        ))}
                    </Select>
                </Field>

                <Field label="País" htmlFor="pais" required>
                    <Select id="pais" defaultValue={"ARG"} disabled {...register("pais", { required: true })} className="cursor-not-allowed text-ink-soft/60">
                        <option value="ARG">Argentina</option>
                    </Select>
                </Field>

                <Field label="Teléfono" htmlFor="telefono" required>
                    <Input id="telefono" type="tel" {...register("telefono", { required: true })} />
                </Field>

                <div className="flex items-center gap-3 py-2 sm:col-span-2">
                    <input
                        type="checkbox"
                        id="recordarDireccion"
                        className="size-5 accent-amber-500"
                        {...register("recordarDireccion", { required: false })}
                    />
                    <label htmlFor="recordarDireccion" className="text-ink">
                        Guardar esta dirección para próximas compras
                    </label>
                </div>

                <div className="sm:col-span-2">
                    <Button type="submit" disabled={!isValid} size="lg" className="w-full sm:w-auto sm:px-12">
                        Continuar
                    </Button>
                </div>
            </form>
        </div>
    );
}
