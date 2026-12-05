import Link from "next/link";
import { clsx } from "clsx";
import { CATEGORIES } from "@/data/categories";

interface Props {
    /** Slug de la categoría activa; vacío = "Todas". */
    active?: string;
}

/** Accesos rápidos entre categorías, arriba del catálogo. */
export function CategoryTabs({ active }: Props) {
    const tabs = [{ href: "/productos", label: "Todas", slug: "" }, ...CATEGORIES.map((c) => ({ href: `/productos/${c.slug}`, label: c.title, slug: c.slug }))];

    return (
        <nav aria-label="Categorías" className="-mx-4 mb-8 overflow-x-auto px-4">
            <ul className="flex w-max gap-2">
                {tabs.map((tab) => {
                    const isActive = (active ?? "") === tab.slug;
                    return (
                        <li key={tab.href}>
                            <Link
                                href={tab.href}
                                aria-current={isActive ? "page" : undefined}
                                className={clsx(
                                    "inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-3 focus-visible:outline-amber-400",
                                    isActive ? "border-amber-500 bg-amber-500 text-[var(--button-on-amber)]" : "border-cream-300 text-ink hover:bg-cream-200"
                                )}
                            >
                                {tab.label}
                            </Link>
                        </li>
                    );
                })}
                <li>
                    <Link
                        href="/aromas"
                        className="inline-flex min-h-11 items-center rounded-full border border-cream-300 px-5 text-sm font-medium whitespace-nowrap text-ink transition-colors hover:bg-cream-200 focus-visible:outline-3 focus-visible:outline-amber-400"
                    >
                        Por aroma
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
