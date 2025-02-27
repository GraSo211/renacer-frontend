import { create } from "zustand";
import { persist } from "zustand/middleware";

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

interface AdressState {
    address: Address;
    addAddress: (address: Address) => void;
}

export const useAddressStore = create<AdressState>()(
    persist(
        (set) => ({
            address: { nombre: "", apellido: "", direccion: "", codigoPostal: "", ciudad: "", provincia: "", pais: "", telefono: "" },
            addAddress: (address: Address) => set({ address }),
        }),
        { name: "address" }
    )
);
