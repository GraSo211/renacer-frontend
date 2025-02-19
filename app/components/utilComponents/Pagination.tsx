"use client";
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation';
import React from 'react'
import { IoChevronBackOutline, IoChevronForwardOutline } from 'react-icons/io5'
import { generatePaginationNumbers } from '../../services/generatePaginationNumbers';


interface Props{
    totalPages:number
    firstPage:boolean;
    lastPage:boolean;
}

export default function Pagination({totalPages, firstPage, lastPage}:Props) {
    const pathName = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams.get("page")) ?? 0;

    const paginationNumbers = generatePaginationNumbers(currentPage, totalPages);


    const createPageUrl= (pageNumber:number| string)=>{
        const params = new URLSearchParams(searchParams);
        if(pageNumber === "..."){
            return `${pathName}?${params.toString()}`
        }

        if(+pageNumber < 0){
            return `${pathName}`
        }
        if(+pageNumber > totalPages-1 ){
            return `${pathName}?${params.toString()}`
        }

        params.set("page", pageNumber.toString());
        return `${pathName}?${params.toString()}`
    }
    

    return (
        <div className="flex mt-5">
        <Link href={createPageUrl(currentPage-1)} className={"flex items-center justify-center px-4 py-2 mx-1 text-gray-700 transition-colors duration-300 transform bg-gray-200 rounded-md rtl:-scale-x-100   hover:bg-blue-500  hover:text-white"}>
            <IoChevronBackOutline size={20}></IoChevronBackOutline>
        </Link>
        {
            paginationNumbers.map((number)=>(
            <Link key={number} href={createPageUrl(number)} className="hidden px-4 py-2 mx-1  text-gray-700 transition-colors duration-300 transform bg-gray-100 rounded-md sm:inline  hover:bg-blue-500  hover:text-white ">
            {number}
            </Link>
            ))
        }
    
        <Link href={createPageUrl(currentPage+1)} className="flex items-center justify-center px-4 py-2 mx-1 text-gray-700 transition-colors duration-300 transform bg-gray-200 rounded-md rtl:-scale-x-100   hover:bg-blue-500  hover:text-white ">
            <IoChevronForwardOutline size={20}></IoChevronForwardOutline>
        </Link>
    </div>

  )
}
