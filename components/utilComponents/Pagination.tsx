"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";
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

    if (totalPages <= 1) return null;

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

    const navBtn =
        "grid h-11 w-11 place-content-center rounded-full border transition-colors focus-visible:outline-3 focus-visible:outline-amber-400";

    return (
        <nav aria-label="Paginación de productos" className="flex items-center gap-1 mt-10">
            <Link
                href={createPageUrl(currentPage - 1)}
                aria-label="Página anterior"
                aria-disabled={firstPage}
                tabIndex={firstPage ? -1 : 0}
                className={clsx(navBtn, firstPage ? "cursor-not-allowed border-cream-200 text-ink-soft/40" : "border-cream-300 text-ink hover:bg-cream-200")}
            >
                <IoChevronBackOutline size={20} aria-hidden="true" />
            </Link>

            {paginationNumbers.map((number) => {
                const isCurrent = number === currentPage;
                return (
                    <Link
                        key={number}
                        href={createPageUrl(number)}
                        aria-current={isCurrent ? "page" : undefined}
                        aria-label={number === "..." ? "Páginas intermedias" : `Ir a la página ${Number(number) + 1}`}
                        className={clsx(
                            "hidden sm:inline-grid h-11 min-w-11 place-content-center rounded-full px-3 font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-amber-400",
                            isCurrent ? "bg-amber-500 text-brown-900 shadow-soft" : "text-ink hover:bg-cream-200"
                        )}
                    >
                        {number === "..." ? number : Number(number) + 1}
                    </Link>
                );
            })}

            <Link
                href={createPageUrl(currentPage + 1)}
                aria-label="Página siguiente"
                aria-disabled={lastPage}
                tabIndex={lastPage ? -1 : 0}
                className={clsx(navBtn, lastPage ? "cursor-not-allowed border-cream-200 text-ink-soft/40" : "border-cream-300 text-ink hover:bg-cream-200")}
            >
                <IoChevronForwardOutline size={20} aria-hidden="true" />
            </Link>
        </nav>
    );
}
