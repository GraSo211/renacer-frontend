import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

interface FilterSelect {
    name: string;
    label: string;
    value?: string;
    options: { value: string; label: string }[];
}

interface Props {
    q?: string;
    placeholder: string;
    selects?: FilterSelect[];
    /** Ruta a la que vuelve "Limpiar". */
    resetHref: string;
}

/** Formulario GET: filtra desde el servidor y vuelve a la página 1. No necesita JavaScript. */
export function AdminSearchForm({ q, placeholder, selects = [], resetHref }: Props) {
    const filtered = !!q || selects.some((s) => s.value);
    return (
        <form method="get" role="search" className="flex flex-wrap items-center gap-2">
            <Input type="search" name="q" defaultValue={q} placeholder={placeholder} aria-label={placeholder} className="w-full sm:w-72" />
            {selects.map((s) => (
                <Select key={s.name} name={s.name} defaultValue={s.value ?? ""} aria-label={s.label} className="w-auto">
                    {s.options.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </Select>
            ))}
            <Button type="submit" size="sm">Buscar</Button>
            {filtered && (
                <a href={resetHref} className="text-sm font-semibold text-amber-300 hover:underline">
                    Limpiar
                </a>
            )}
        </form>
    );
}
