"use server";

import { auth } from "@/auth.config";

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

export const setUserAddress = async (address: Address) => {
    const session = await auth();
    if (!session?.user) {
        return { ok: false, message: "Debe estar autenticado." };
    }

    try {
        const newAddress = await createOrReplaceAddress(address, session.user.id, session.user.jwt);
        return {
            ok: true,
            address: newAddress,
        };
    } catch (error) {
        console.error(error);
        return {
            ok: false,
            message: "No se pudo guardar la direccion.",
        };
    }
};

const createOrReplaceAddress = async (address: Address, userId: string, jwt: string) => {
    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
    };

    const response = await fetch(`${process.env.BACKEND_URL}/api/address/user/${userId}`, { headers });

    // El backend toma el usuario del token; no hace falta mandarlo en el cuerpo.
    const addressToSave = JSON.stringify({
        nombre: address.nombre,
        apellido: address.apellido,
        direccion: address.direccion,
        codigoPostal: address.codigoPostal,
        ciudad: address.ciudad,
        provincia: address.provincia,
        pais: address.pais,
        telefono: address.telefono,
    });

    let saved: Response;
    if (response.status === 404) {
        saved = await fetch(`${process.env.BACKEND_URL}/api/address/`, {
            method: "POST",
            headers,
            body: addressToSave,
        });
    } else if (response.ok) {
        saved = await fetch(`${process.env.BACKEND_URL}/api/address/${userId}`, {
            method: "PUT",
            headers,
            body: addressToSave,
        });
    } else {
        throw new Error(`No se pudo leer la direccion (${response.status}).`);
    }

    if (!saved.ok) throw new Error(`No se pudo guardar la direccion (${saved.status}).`);
    return saved.json();
};
