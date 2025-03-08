"use client";

import clsx from "clsx";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { provincias } from "@/data/provincias-data";
import { useAddressStore } from "@/services/stores/address";
import { setUserAddress } from "@/actions/address/setUserAddress";
import { useSession } from "next-auth/react";
import { deleteUserAddress } from "@/actions/address/deleteUserAddress";
import { useRouter } from "next/navigation";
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

interface Props{
    userStoredAdress?: Partial<Address>;
}

export default function AdressForm({ }:Props) {
    const router = useRouter();
    const {data:session} = useSession({required:true});

    const setAddress = useAddressStore((state)=>state.addAddress);
    const address = useAddressStore((state)=>state.address);
    const {
        register,
        reset,
        handleSubmit,
        formState: { isValid },
    } = useForm<FormInput>({
        defaultValues:{
           
            recordarDireccion:false,
        }
    });

    useEffect(() => {
      if(address.nombre){
        reset(address);
      }
    }, [reset, address])


    const onSubmit = (data:FormInput) => {
        
        const {recordarDireccion, ...restoAddressForm} = data;
        console.log("hola:",restoAddressForm)
        setAddress(restoAddressForm)    
        if(recordarDireccion){
            setUserAddress(restoAddressForm, session!.user.id)
        }else{
            deleteUserAddress(session!.user.id)
            
        }

        router.replace("/checkout")
    };
    return (
        <div className="w-full  xl:w-[1000px] flex flex-col justify-center text-left">
            <h1 className="text-2xl 2xl:text-4xl font-bold">Direccion</h1>
            <h2 className="text-xl font-bold">Dirección de entrega </h2>

            <form className="grid grid-cols-1 gap-2 sm:gap-5 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col mb-2">
                    <span>Nombre</span>
                    <input type="text" className="p-1 border border-gray-200 rounded-md bg-gray-100" {...register("nombre", { required: true })} autoFocus />
                </div>

                <div className="flex flex-col mb-2">
                    <span>Apellido</span>
                    <input type="text" className="p-1 border border-gray-200 rounded-md bg-gray-100" {...register("apellido", { required: true })} />
                </div>

                <div className="flex flex-col mb-2">
                    <span>Dirección</span>
                    <input type="text" className="p-1 border border-gray-200 rounded-md bg-gray-100" {...register("direccion", { required: true })} />
                </div>

                <div className="flex flex-col mb-2">
                    <span>Código postal</span>
                    <input type="text" className="p-1 border border-gray-200 rounded-md bg-gray-100" {...register("codigoPostal", { required: true })} />
                </div>

                <div className="flex flex-col mb-2">
                    <span>Ciudad</span>
                    <input type="text" className="p-1 border border-gray-200 rounded-md bg-gray-100" {...register("ciudad", { required: true })} />
                </div>

                <div className="flex flex-col mb-2">
                    <span>Provincia</span>
                    <select className="p-1 border border-gray-200 rounded-md  bg-gray-100" {...register("provincia", { required: true })}>
                        <option value="">[ Seleccione ]</option>
                        {provincias.map((provincia) => (
                            <option key={provincia.id} value={provincia.id}>
                                {provincia.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col ">
                    <span>País</span>
                    <select defaultValue={"ARG"} disabled className="p-1 cursor-not-allowed border border-gray-200 rounded-md text-gray-500 bg-gray-100" {...register("pais", { required: true })}>
                        <option value="">[ Seleccione ]</option>
                        <option value="ARG">Argentina </option>
                    </select>
                </div>

                <div className="flex flex-col ">
                    <span>Teléfono</span>
                    <input type="text" className="p-1 border border-gray-200 rounded-md bg-gray-100" {...register("telefono", { required: true })} />
                </div>

                <div className="inline-flex items-center col-span-2 ">
                    <label className="relative flex cursor-pointer items-center rounded-full p-3" htmlFor="checkbox-5">
                        <input
                            type="checkbox"
                            className="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-teal-500 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-teal-500 checked:bg-teal-500 checked:before:bg-teal-500 hover:before:opacity-10"
                            id="checkbox-5"
                            {...register("recordarDireccion", { required: false })}
                        />
                        <div className="pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0 transition-opacity peer-checked:opacity-100">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" stroke="currentColor" strokeWidth="1">
                                <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                ></path>
                            </svg>
                        </div>
                    </label>
                    <span>¿Recordar direccion?</span>
                </div>

                <button
                    type="submit"
                    disabled={!isValid}
                    className={clsx("flex w-full md:w-1/2  mb-3 rounded border justify-center  text-white  p-2 ", {
                        "bg-teal-500 cursor-pointer hover:bg-teal-600": isValid,
                        "bg-gray-500 cursor-not-allowed": !isValid,
                    })}
                >
                    Siguiente
                </button>
            </form>
        </div>
    );
}
