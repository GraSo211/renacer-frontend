import { useContext } from "react";
import { CarroContext } from "./carroviejo";

export const useCarro = () => {
    const carro = useContext(CarroContext)


    if(carro === undefined){
        throw new Error("useCart debe usar dentro de un CarroProvider")
    }


    return carro
}