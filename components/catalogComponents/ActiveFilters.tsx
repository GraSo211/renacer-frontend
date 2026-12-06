"use client";

import { IoClose } from "react-icons/io5";
import { CATEGORIES } from "@/data/categories";
import { AVAILABILITY_OPTIONS, PROMO_OPTIONS } from "@/lib/catalogFilters";
import { formatPrice } from "@/services/formatPrice";
import { useCatalog } from "./CatalogContext";

/** Chips de "Filtros activos": cada uno quita su filtro; "Limpiar todo" deja solo el orden. */
export function ActiveFilters() {
    const { filters, fragrances, update } = useCatalog();

    const chips: { key: string; label: string; remove: () => void }[] = [
        ...filters.categories.map((value) => ({
            key: `c-${value}`,
            label: CATEGORIES.find((c) => c.value === value)?.label ?? value,
            remove: () => update({ categories: filters.categories.filter((v) => v !== value) }),
        })),
        ...filters.fragranceIds.map((id) => ({
            key: `f-${id}`,
            label: fragrances.find((f) => f.id === id)?.name ?? `Aroma #${id}`,
            remove: () => update({ fragranceIds: filters.fragranceIds.filter((v) => v !== id) }),
        })),
        ...(filters.minPrice !== undefined || filters.maxPrice !== undefined
            ? [
                  {
                      key: "price",
                      label: priceLabel(filters.minPrice, filters.maxPrice),
                      remove: () => update({ minPrice: undefined, maxPrice: undefined }),
                  },
              ]
            : []),
        ...filters.promos.map((value) => ({
            key: `p-${value}`,
            label: PROMO_OPTIONS.find((o) => o.value === value)?.label ?? value,
            remove: () => update({ promos: filters.promos.filter((v) => v !== value) }),
        })),
        ...filters.availability.map((value) => ({
            key: `a-${value}`,
            label: AVAILABILITY_OPTIONS.find((o) => o.value === value)?.label ?? value,
            remove: () => update({ availability: filters.availability.filter((v) => v !== value) }),
        })),
    ];

    if (chips.length === 0) return null;

    return (
        <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-ink-soft">Filtros activos:</span>
            <ul className="contents">
                {chips.map((chip) => (
                    <li key={chip.key}>
                        <button
                            type="button"
                            onClick={chip.remove}
                            aria-label={`Quitar filtro ${chip.label}`}
                            className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-amber-400 py-1 pr-2.5 pl-3.5 text-xs font-semibold text-[color:var(--button-on-amber)] transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                        >
                            {chip.label}
                            <IoClose size={14} aria-hidden="true" />
                        </button>
                    </li>
                ))}
            </ul>
            <button
                type="button"
                onClick={() => update({ categories: [], fragranceIds: [], promos: [], availability: [], minPrice: undefined, maxPrice: undefined })}
                className="min-h-8 px-1 text-sm font-medium text-amber-400 underline underline-offset-4 hover:text-amber-300"
            >
                Limpiar todo
            </button>
        </div>
    );
}

function priceLabel(min?: number, max?: number) {
    if (min !== undefined && max !== undefined) return `${formatPrice(min)} – ${formatPrice(max)}`;
    if (min !== undefined) return `Desde ${formatPrice(min)}`;
    return `Hasta ${formatPrice(max!)}`;
}
