"use client";
import React, { useEffect, useState } from "react";
import { IoAddCircleOutline, IoRemoveCircleOutline } from "react-icons/io5";

interface Props {
    quantity?: number;
    setCantProducts?: (cant:number)=>void;
}

export default function QuantitySelector({ quantity = 1, setCantProducts }: Props) {
    const [count, setCount] = useState(quantity);
    const onCuantityChange = (quantity: number) => {
        if (count + quantity < 1) return;
        setCount(count + quantity);
        
    };
    useEffect(()=>{
        if(setCantProducts)setCantProducts(count);
    },[count, setCantProducts])
    
    return (
        <div className="flex flex-row gap-1 items-center   ">

            <div className="flex  w-1/2 justify-evenly items-center  ">
                <IoRemoveCircleOutline size={20} className="cursor-pointer hover:bg-gray-200 rounded-full  " onClick={() => onCuantityChange(-1)} />

                <span className="px-8 mx-3  text-center   border rounded-sm bg-gray-100  ">{count}</span>

                <IoAddCircleOutline size={20} className="cursor-pointer hover:bg-gray-200 rounded-full " onClick={() => onCuantityChange(1)} />
            </div>
        </div>
    );
}
