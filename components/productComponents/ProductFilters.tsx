"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { IoSearchOutline, IoClose } from "react-icons/io5";
import type { Fragrance } from "@/types/product";

interface ProductFiltersProps {
    fragrances: Fragrance[];
    category?: string;
    showCategory?: boolean;
}

const sortOptions = [
    { value: "", label: "Relevancia" },
    { value: "price_asc", label: "Precio: menor a mayor" },
    { value: "price_desc", label: "Precio: mayor a menor" },
    { value: "newest", label: "Más nuevos" },
];

export function ProductFilters({ fragrances, category, showCategory = true }: ProductFiltersProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
    const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
    const [fragranceId, setFragranceId] = useState(searchParams.get("fragranceId") ?? "");
    const [sort, setSort] = useState(searchParams.get("sort") ?? "");
    const [cat, setCat] = useState(searchParams.get("category") ?? category ?? "");

    const applyFilters = useCallback(() => {
        const params = new URLSearchParams();
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        if (fragranceId) params.set("fragranceId", fragranceId);
        if (sort) params.set("sort", sort);
        if (cat && showCategory) params.set("category", cat);
        params.set("page", "0");
        router.push(`${pathname}?${params.toString()}`);
    }, [minPrice, maxPrice, fragranceId, sort, cat, showCategory, pathname, router]);

    const clearFilters = () => {
        setMinPrice("");
        setMaxPrice("");
        setFragranceId("");
        setSort("");
        setCat(category ?? "");
        router.push(pathname);
    };

    const hasActiveFilters = minPrice || maxPrice || fragranceId || sort || (showCategory && cat);

    return (
        <div className="flex flex-col gap-4 rounded-card border border-cream-200 bg-cream-100 p-5 shadow-soft md:grid md:grid-cols-2 md:gap-x-5 lg:flex">
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink md:col-span-2">
                <IoSearchOutline size={20} aria-hidden="true" />
                Filtrar productos
            </h2>

            {showCategory && (
                <Field label="Categoría" htmlFor="filter-category">
                    <Select id="filter-category" value={cat} onChange={(e) => setCat(e.target.value)}>
                        <option value="">Todas</option>
                        <option value="ENVASE">Envase</option>
                        <option value="MOLDE">Molde</option>
                    </Select>
                </Field>
            )}

            <div className="grid grid-cols-2 gap-3">
                <Field label="Precio mín." htmlFor="filter-min">
                    <Input id="filter-min" type="number" min="0" placeholder="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
                </Field>
                <Field label="Precio máx." htmlFor="filter-max">
                    <Input id="filter-max" type="number" min="0" placeholder="9999" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
                </Field>
            </div>

            <Field label="Aroma" htmlFor="filter-fragrance">
                <Select id="filter-fragrance" value={fragranceId} onChange={(e) => setFragranceId(e.target.value)}>
                    <option value="">Todos</option>
                    {fragrances.map((f) => (
                        <option key={f.id} value={f.id}>
                            {f.name}
                        </option>
                    ))}
                </Select>
            </Field>

            <Field label="Ordenar por" htmlFor="filter-sort">
                <Select id="filter-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                    {sortOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </Select>
            </Field>

            <div className="mt-1 flex flex-col gap-2 md:col-span-2 md:flex-row md:justify-end lg:flex-col">
                <Button type="button" onClick={applyFilters} className="w-full md:w-auto md:px-10 lg:w-full">
                    Aplicar filtros
                </Button>
                {hasActiveFilters && (
                    <Button type="button" variant="ghost" onClick={clearFilters} className="w-full md:w-auto lg:w-full">
                        <IoClose size={18} aria-hidden="true" />
                        Limpiar
                    </Button>
                )}
            </div>
        </div>
    );
}
