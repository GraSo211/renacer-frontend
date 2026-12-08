"use client";
import { getAddress } from "@/actions/address/getAddress";
import { Session } from "next-auth";
import React, { useEffect, useState } from "react";
import { provincias } from "@/data/provincias-data";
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
            const res = await getAddress();

            if (!res.ok) {
                setAddress(false);
            } else {
                setAddress(res.data);
            }
        };

        fetchAddress();
    }, [session]);

    if (typeof address === "boolean") return;

    const rows: [string, string][] = [
        ["Nombre", `${address.nombre} ${address.apellido}`],
        ["Dirección", address.direccion],
        ["Código postal", address.codigoPostal],
        ["Ciudad", address.ciudad],
        ["Provincia", provincias.find((p) => p.id === address.provincia)?.nombre ?? address.provincia],
        ["País", address.pais],
        ["Teléfono", address.telefono],
    ];

    return (
        <section className="rounded-card border border-cream-200 bg-night-card p-6">
            <h2 className="mb-4 font-serif text-xl text-ink">Dirección guardada</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 text-sm">
                {rows.map(([label, value]) => (
                    <div key={label} className="contents">
                        <dt className="border-b border-cream-200 py-2 text-ink-soft">{label}</dt>
                        <dd className="border-b border-cream-200 py-2 text-ink">{value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
