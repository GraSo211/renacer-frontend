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
    const { data: session } = useSession({ required: true });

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
            setUserAddress(restoAddressForm, session!.user.id);
        } else {
            deleteUserAddress(session!.user.id);
        }

        router.replace("/checkout");
    };

    return (
        <div className="w-full xl:w-[1000px] flex flex-col justify-center text-left px-4 sm:px-0">
            <PageHeading eyebrow="Checkout" title="Dirección" className="mb-2" />
            <h2 className="text-xl font-bold text-ink mt-1">Dirección de entrega</h2>

            <form className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 mt-4" onSubmit={handleSubmit(onSubmit)}>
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
                        <option value="">[ Seleccione ]</option>
                        {provincias.map((provincia) => (
                            <option key={provincia.id} value={provincia.id}>
                                {provincia.nombre}
                            </option>
                        ))}
                    </Select>
                </Field>

                <Field label="País" htmlFor="pais" required>
                    <Select id="pais" defaultValue={"ARG"} disabled {...register("pais", { required: true })} className="cursor-not-allowed text-ink-soft/60">
                        <option value="">[ Seleccione ]</option>
                        <option value="ARG">Argentina</option>
                    </Select>
                </Field>

                <Field label="Teléfono" htmlFor="telefono" required>
                    <Input id="telefono" type="tel" {...register("telefono", { required: true })} />
                </Field>

                <div className="inline-flex items-center gap-3 col-span-2 py-2">
                    <input
                        type="checkbox"
                        id="recordarDireccion"
                        className="h-5 w-5 accent-amber-500"
                        {...register("recordarDireccion", { required: false })}
                    />
                    <label htmlFor="recordarDireccion" className="text-ink">
                        ¿Recordar dirección?
                    </label>
                </div>

                <div className="col-span-2">
                    <Button type="submit" disabled={!isValid} size="lg" className="w-full md:w-1/2">
                        Siguiente
                    </Button>
                </div>
            </form>
        </div>
    );
}
