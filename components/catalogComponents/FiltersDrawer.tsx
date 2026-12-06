"use client";

import { useEffect, useRef, useState } from "react";
import { IoClose, IoOptionsOutline } from "react-icons/io5";
import { countActiveFilters } from "@/lib/catalogFilters";
import { useCatalog } from "./CatalogContext";
import { CatalogFiltersPanel } from "./CatalogFiltersPanel";

/**
 * Filtros en mobile: botón "Filtros (n)" que abre un drawer lateral.
 * Es un <dialog> modal con un scroller horizontal de dos paradas (abierto / cerrado):
 * el swipe lo maneja el navegador con scroll-snap y un IntersectionObserver
 * cierra el diálogo cuando el panel salió de pantalla. Estilos en globals.css (.Drawer).
 */
export function FiltersDrawer() {
    const { filters, isPending } = useCatalog();
    const active = countActiveFilters(filters);

    const dialogRef = useRef<HTMLDialogElement>(null);
    const scrollerRef = useRef<HTMLDivElement>(null);
    const sheetRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current!;
        const scroller = scrollerRef.current!;
        const sheet = sheetRef.current!;

        const visibleThreshold = 1 / window.innerWidth;
        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries.at(-1)!;
                if (entry.intersectionRatio < visibleThreshold && dialog.open) {
                    dialog.close();
                    setOpen(false);
                }
                if (entry.intersectionRatio === 1) setOpen(true);
            },
            { root: dialog, threshold: [visibleThreshold, 1] }
        );
        observer.observe(sheet);

        // Fallback: sin scroll-driven animations, el fondo se oscurece desde JS.
        const fadeFallback = () => dialog.style.setProperty("--drawer-backdrop", String(1 - scroller.scrollLeft / sheet.offsetWidth));
        const needsFadeFallback = !CSS.supports("animation-timeline: scroll()");
        if (needsFadeFallback) scroller.addEventListener("scroll", fadeFallback);

        return () => {
            observer.disconnect();
            if (needsFadeFallback) scroller.removeEventListener("scroll", fadeFallback);
        };
    }, []);

    const openDrawer = async () => {
        const dialog = dialogRef.current!;
        const scroller = scrollerRef.current!;
        dialog.showModal();
        if (!CSS.supports("scroll-initial-target", "nearest")) {
            scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        }
        scroller.scrollTo({ left: 0, behavior: "auto" });
    };

    const closeDrawer = () => {
        const scroller = scrollerRef.current!;
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
    };

    return (
        <>
            <button
                type="button"
                onClick={openDrawer}
                aria-expanded={open}
                aria-controls="catalog-filters-drawer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-4 text-sm font-medium text-ink transition-colors hover:border-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 lg:hidden"
            >
                <IoOptionsOutline size={18} aria-hidden="true" />
                Filtros{active > 0 && ` (${active})`}
            </button>

            <dialog
                ref={dialogRef}
                id="catalog-filters-drawer"
                aria-labelledby="catalog-filters-drawer-title"
                className="Drawer"
                onClick={(e) => {
                    if (!sheetRef.current!.contains(e.target as Node)) closeDrawer();
                }}
                onCancel={(e) => {
                    if (e.cancelable) {
                        e.preventDefault();
                        closeDrawer();
                    }
                }}
            >
                <div ref={scrollerRef} className="Drawer-scroller">
                    <div ref={sheetRef} className="Drawer-sheet bg-cream-100 text-ink">
                        <div className="flex items-center justify-between border-b border-cream-200 px-5 py-4">
                            <h2 id="catalog-filters-drawer-title" className="text-lg font-bold">
                                Filtros
                            </h2>
                            <button
                                type="button"
                                onClick={closeDrawer}
                                autoFocus
                                aria-label="Cerrar filtros"
                                className="grid size-11 place-content-center rounded-full text-ink-soft hover:bg-cream-200 focus-visible:outline-2 focus-visible:outline-amber-400"
                            >
                                <IoClose size={22} aria-hidden="true" />
                            </button>
                        </div>
                        <div className={`min-h-0 overflow-y-auto px-5 py-5 transition-opacity ${isPending ? "opacity-60" : ""}`}>
                            <CatalogFiltersPanel />
                        </div>
                        <div className="border-t border-cream-200 p-4">
                            <button
                                type="button"
                                onClick={closeDrawer}
                                className="min-h-11 w-full rounded-full bg-amber-400 font-medium text-[color:var(--button-on-amber)] hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                            >
                                Ver resultados
                            </button>
                        </div>
                    </div>
                </div>
            </dialog>
        </>
    );
}
