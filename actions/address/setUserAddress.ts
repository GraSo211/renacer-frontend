"use server";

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

export const setUserAddress = async (address: Address, userId: string) => {
    try {
        const newAddress = await createOrReplaceAddress(address, userId);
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

const createOrReplaceAddress = async (address: Address, userId: string) => {
    try {

        const response = await fetch(`${process.env.BACKEND_URL}/api/address/user/${userId}`);

        const existentAddress = await response.json();

        const addressToSave = JSON.stringify({
            nombre: address.nombre,
            apellido: address.apellido,
            direccion: address.direccion,
            codigoPostal: address.codigoPostal,
            ciudad: address.ciudad,
            provincia: address.provincia,
            pais: address.pais,
            telefono: address.telefono,
            user: {id:userId},
        });

        if (existentAddress.status===404) {
            const newAddress = await fetch(`${process.env.BACKEND_URL}/api/address/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: addressToSave,
            })
                .then((res) => res.json())
                .then((data) => {
                    return data;
                });
            return newAddress;
        }

        const updatedAddress = await fetch(`${process.env.BACKEND_URL}/api/address/${userId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: addressToSave,
        })
            .then((res) => res.json())
            .then((data) => {
                return data;
            });
        return updatedAddress;
    } catch (error) {
        console.error(error);
        throw new Error("No se pudo guardar la direccion.");
    }
};
