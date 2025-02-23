"use client";
import React  from "react";
import { IoAddCircleOutline, IoRemoveCircleOutline } from "react-icons/io5";

interface Props {
    quantity?: number;
    onQuantityChange: (cant:number)=>void;
}

export default function QuantitySelector({ quantity = 1, onQuantityChange }: Props) {
    const onValueChange = (value: number) => {
        if (quantity + value < 1) return;
        onQuantityChange(quantity + value);
        
    };

    
    return (
        <div className="flex flex-row gap-1 items-center   ">

            <div className="flex  w-1/2 justify-evenly items-center  ">
                <IoRemoveCircleOutline size={20} className="cursor-pointer hover:bg-gray-200 rounded-full select-all " onClick={() => onValueChange(-1)} />

                <span className="px-8 mx-3 w-20 text-center   border rounded-sm border-gray-400 bg-gray-100 select-none ">{quantity}</span>

                <IoAddCircleOutline size={20} className="cursor-pointer hover:bg-gray-200 rounded-full select-all " onClick={() => onValueChange(1)} />
            </div>
        </div>
    );
}
