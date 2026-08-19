"use client";
import { getAddress } from "@/actions/address/getAddress";
import { Session } from "next-auth";
import React, { useEffect, useState } from "react";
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
    session: Session;
}
export default function AdressInfo({ session }: Props) {
    const [address, setAddress] = useState<Address | boolean>(false);

    useEffect(() => {
        const fetchAddress = async () => {
            const res = await getAddress(session.user.id);

            if (!res.ok) {
                setAddress(false);
            } else {
                setAddress(res.data);
            }
        };

        fetchAddress();
    }, [session]);

    if (typeof address === "boolean") return;
    return (
        <div className="bg-white p-6 rounded-card shadow-soft border border-cream-200">
            <strong className="text-xl font-semibold text-brown-800 block mb-4">Datos de la Dirección del Usuario:</strong>

            <div className="flex flex-col gap-2 text-ink-soft">
                <span className="border-b border-cream-200 pb-1">
                    <strong>Nombre:</strong> {address.nombre} {address.apellido}
                </span>
                <span className="border-b border-cream-200 pb-1">
                    <strong>Dirección:</strong> {address.direccion}
                </span>
                <span className="border-b border-cream-200 pb-1">
                    <strong>Código Postal:</strong> {address.codigoPostal}
                </span>
                <span className="border-b border-cream-200 pb-1">
                    <strong>Ciudad:</strong> {address.ciudad}
                </span>
                <span className="border-b border-cream-200 pb-1">
                    <strong>Provincia:</strong> {address.provincia}
                </span>
                <span className="border-b border-cream-200 pb-1">
                    <strong>País:</strong> {address.pais}
                </span>
                <span>
                    <strong>Teléfono:</strong> {address.telefono}
                </span>
            </div>
        </div>
    );
}
