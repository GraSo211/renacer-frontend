"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { clsx } from "clsx";

interface Props {
    id: string;
    defaultValue?: string;
    autoFocus?: boolean;
    className?: string;
    /** Se llama justo antes de navegar (p. ej. para cerrar el menú lateral). */
    onSearch?: () => void;
}

/** Buscador de productos: lleva a /buscar?q=… */
export function SearchForm({ id, defaultValue = "", autoFocus, className, onSearch }: Props) {
    const router = useRouter();

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        if (!q) return;
        onSearch?.();
        router.push(`/buscar?q=${encodeURIComponent(q)}`);
    };

    return (
        <form onSubmit={handleSubmit} role="search" className={clsx("relative", className)}>
            <label htmlFor={id} className="sr-only">
                Buscar productos
            </label>
            <IoSearchOutline size={20} className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
            <input
                id={id}
                name="q"
                type="search"
                defaultValue={defaultValue}
                autoFocus={autoFocus}
                enterKeyHint="search"
                placeholder="Buscar velas, aromas, intenciones…"
                className="w-full rounded-full border border-cream-300 bg-cream-100 py-3 pr-28 pl-11 text-ink placeholder:text-ink-soft/60 focus-visible:outline-3 focus-visible:outline-amber-400"
            />
            <button
                type="submit"
                className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-[var(--button-on-amber)] transition-colors hover:bg-amber-400 focus-visible:outline-3 focus-visible:outline-amber-400"
            >
                Buscar
            </button>
        </form>
    );
}
