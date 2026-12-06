"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { CATEGORIES } from "@/data/categories";
import { AVAILABILITY_OPTIONS, PROMO_OPTIONS, toggle } from "@/lib/catalogFilters";
import { useCatalog } from "./CatalogContext";

/** Espera tras tipear un precio antes de aplicarlo. */
const PRICE_DEBOUNCE_MS = 700;

/** Contenido del sidebar de filtros. Se usa en el aside de escritorio y en el drawer de mobile. */
export function CatalogFiltersPanel() {
    const { filters, fragrances, update } = useCatalog();

    return (
        <div className="flex flex-col divide-y divide-cream-200">
            <FilterSection title="Categorías">
                {CATEGORIES.map((c) => (
                    <CheckOption
                        key={c.value}
                        label={c.label}
                        checked={filters.categories.includes(c.value)}
                        onChange={() => update({ categories: toggle(filters.categories, c.value) })}
                    />
                ))}
            </FilterSection>

            {fragrances.length > 0 && (
                <FilterSection title="Aromas" scroll={fragrances.length > 6}>
                    {fragrances.map((f) => (
                        <CheckOption
                            key={f.id}
                            label={f.name}
                            checked={filters.fragranceIds.includes(f.id)}
                            onChange={() => update({ fragranceIds: toggle(filters.fragranceIds, f.id) })}
                        />
                    ))}
                </FilterSection>
            )}

            <FilterSection title="Precio">
                <PriceRange />
            </FilterSection>

            <FilterSection title="Promociones">
                {PROMO_OPTIONS.map((o) => (
                    <CheckOption
                        key={o.value}
                        label={o.label}
                        checked={filters.promos.includes(o.value)}
                        onChange={() => update({ promos: toggle(filters.promos, o.value) })}
                    />
                ))}
            </FilterSection>

            <FilterSection title="Disponibilidad">
                {AVAILABILITY_OPTIONS.map((o) => (
                    <CheckOption
                        key={o.value}
                        label={o.label}
                        checked={filters.availability.includes(o.value)}
                        onChange={() => update({ availability: toggle(filters.availability, o.value) })}
                    />
                ))}
            </FilterSection>
        </div>
    );
}

function FilterSection({ title, scroll = false, children }: { title: string; scroll?: boolean; children: ReactNode }) {
    return (
        <fieldset className="py-5 first:pt-0">
            <legend className="mb-3 float-left w-full text-sm font-semibold text-ink">{title}</legend>
            <div className={scroll ? "clear-left flex max-h-48 flex-col gap-1 overflow-y-auto pr-2" : "clear-left flex flex-col gap-1"}>{children}</div>
        </fieldset>
    );
}

function CheckOption({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
    return (
        <label className="flex min-h-9 cursor-pointer items-center gap-3 rounded-lg px-1 text-sm text-ink-soft transition-colors hover:text-ink">
            <input type="checkbox" checked={checked} onChange={onChange} className="size-4 shrink-0 cursor-pointer accent-amber-400" />
            {label}
        </label>
    );
}

function PriceRange() {
    const { filters, update } = useCatalog();
    const id = useId();
    const fromUrl = (n?: number) => (n === undefined ? "" : String(n));
    const [min, setMin] = useState(fromUrl(filters.minPrice));
    const [max, setMax] = useState(fromUrl(filters.maxPrice));
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    // Si la URL cambia por otro lado (chip quitado, "Limpiar todo", Atrás), los campos la siguen.
    useEffect(() => setMin(fromUrl(filters.minPrice)), [filters.minPrice]);
    useEffect(() => setMax(fromUrl(filters.maxPrice)), [filters.maxPrice]);
    useEffect(() => () => clearTimeout(timer.current), []);

    const commit = (nextMin: string, nextMax: string) => {
        clearTimeout(timer.current);
        const parse = (v: string) => (v.trim() === "" || Number(v) < 0 || !Number.isFinite(Number(v)) ? undefined : Number(v));
        let minPrice = parse(nextMin);
        let maxPrice = parse(nextMax);
        if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) [minPrice, maxPrice] = [maxPrice, minPrice];
        if (minPrice === filters.minPrice && maxPrice === filters.maxPrice) return;
        update({ minPrice, maxPrice });
    };

    const schedule = (nextMin: string, nextMax: string) => {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => commit(nextMin, nextMax), PRICE_DEBOUNCE_MS);
    };

    const inputClass =
        "w-full rounded-full border border-cream-300 bg-cream-50 px-4 py-2 text-sm text-ink focus:border-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400";

    return (
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label htmlFor={`${id}-min`} className="mb-1 block text-xs text-ink-soft">
                    Mínimo
                </label>
                <input
                    id={`${id}-min`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    placeholder="$ 0"
                    value={min}
                    onChange={(e) => {
                        setMin(e.target.value);
                        schedule(e.target.value, max);
                    }}
                    onBlur={() => commit(min, max)}
                    onKeyDown={(e) => e.key === "Enter" && commit(min, max)}
                    className={inputClass}
                />
            </div>
            <div>
                <label htmlFor={`${id}-max`} className="mb-1 block text-xs text-ink-soft">
                    Máximo
                </label>
                <input
                    id={`${id}-max`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    placeholder="Sin tope"
                    value={max}
                    onChange={(e) => {
                        setMax(e.target.value);
                        schedule(min, e.target.value);
                    }}
                    onBlur={() => commit(min, max)}
                    onKeyDown={(e) => e.key === "Enter" && commit(min, max)}
                    className={inputClass}
                />
            </div>
        </div>
    );
}
