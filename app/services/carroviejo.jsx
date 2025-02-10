"use client";
import { createContext, useEffect, useState } from "react";

export const CarroContext = createContext();

export function CarroProvider({ children }) {
    let item = null;
    if (typeof window !== 'undefined') {
        item = localStorage.getItem('carrito')
        
    }

    const [carro, setCarro] = useState(item?JSON.parse(item):[]);

    useEffect(()=>{
        if (typeof window !== 'undefined') {
            localStorage.setItem("carrito",JSON.stringify(carro))
        }
        
    },[carro])


    const añadirCarrito = (producto) => {
        const productoIndex = carro.findIndex(productoCarro =>
            productoCarro.id === producto.id &&
            productoCarro.color === producto.color &&
            productoCarro.aroma === producto.aroma
        );
    
        if (productoIndex !== -1) {
            const nuevoCarrito = [...carro];
            nuevoCarrito[productoIndex].cantidad += producto.cantidad;
            setCarro(nuevoCarrito);
        } else {
            setCarro(estadoPrevio => [
                ...estadoPrevio,
                {
                    ...producto,
                    cantidad: producto.cantidad
                }
            ]);
        }
    };

    const eliminarProducto = (producto) => {
        const productoIndex = carro.findIndex(productoCarro =>
            productoCarro.id === producto.id &&
            productoCarro.color === producto.color &&
            productoCarro.aroma === producto.aroma
        );
        if(productoIndex>=0){
            const nuevoCarrito = structuredClone(carro);
            nuevoCarrito.splice(productoIndex,1);
            return setCarro(nuevoCarrito)
        }
    }

    const limpiarCarrito = () => {
        setCarro([]);
    };


    
    
    return (
        <CarroContext.Provider
            value={{
                carro,
                añadirCarrito,
                eliminarProducto,
                limpiarCarrito,
            }}
        >
            {children}
        </CarroContext.Provider>
    );
}
