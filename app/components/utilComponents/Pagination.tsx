"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import React  from "react";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import { generatePaginationNumbers } from "../../services/generatePaginationNumbers";
import clsx from "clsx";

interface Props {
    totalPages: number;
    firstPage: boolean;
    lastPage: boolean;
}

export default function Pagination({ totalPages, firstPage, lastPage }: Props) {
    const pathName = usePathname();
    const searchParams = useSearchParams();
    
    const pageString = searchParams.get("page") ?? 0;

    const currentPage = isNaN(+pageString) ? 0 : +pageString;

    const paginationNumbers = generatePaginationNumbers(currentPage, totalPages);

    const createPageUrl = (pageNumber: number | string) => {
        const params = new URLSearchParams(searchParams);
        if (pageNumber === "...") {
            return `${pathName}?${params.toString()}`;
        }

        if (+pageNumber < 0) {
            return `${pathName}`;
        }
        if (+pageNumber > totalPages - 1) {
            return `${pathName}?${params.toString()}`;
        }

        params.set("page", pageNumber.toString());
        return `${pathName}?${params.toString()}`;
    };

    return (
        <div className="flex  mt-auto   ">
            <Link
                href={createPageUrl(currentPage - 1)}
                className={
                    clsx("flex items-center justify-center px-4 py-2 mx-1 text-gray-700 transition-colors duration-300 transform  rounded-md rtl:-scale-x-100    ",{
                        "bg-gray-400 hover:text-gray-500   ":firstPage,
                        "hover:bg-blue-500 hover:text-white ":!firstPage
                        
                    })
                }
            >
                <IoChevronBackOutline size={20}></IoChevronBackOutline>
            </Link>
            {paginationNumbers.map((number) => (
                <Link
                    key={number}
                    href={createPageUrl(number)}
                    className={clsx("hidden px-4 py-2 mx-1  text-gray-700 transition-colors duration-300 transform  rounded-md sm:inline   ", {
                        "bg-blue-500 shadow-sm text-white hover:bg-blue-400": number === currentPage,
                    })}
                >
                    {number}
                </Link>
            ))}

            <Link
                href={createPageUrl(currentPage + 1)}
                className={
                    clsx("flex items-center justify-center px-4 py-2 mx-1 text-gray-700 transition-colors duration-300 transform  rounded-md rtl:-scale-x-100    ",{
                        "bg-gray-400 hover:text-gray-500   ":lastPage,
                        "hover:bg-blue-500 hover:text-white ":!lastPage
                        
                    })
                }
            >
                <IoChevronForwardOutline size={20}></IoChevronForwardOutline>
            </Link>
        </div>
    );
}
