"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { GiCandleHolder } from "react-icons/gi";
import { BiSolidSprayCan } from "react-icons/bi";
import { IoGridOutline, IoHelpCircleOutline, IoPricetagOutline, IoStarOutline, IoTicketOutline } from "react-icons/io5";
import { FaUsers } from "react-icons/fa6";

const ITEMS = [
    { href: "/admin", label: "Resumen", Icon: IoGridOutline, exact: true },
    { href: "/admin/productos", label: "Productos", Icon: GiCandleHolder },
    { href: "/admin/aromas", label: "Aromas", Icon: BiSolidSprayCan },
    { href: "/admin/pedidos", label: "Pedidos", Icon: IoTicketOutline },
    { href: "/admin/usuarios", label: "Usuarios", Icon: FaUsers },
    { href: "/admin/cupones", label: "Cupones", Icon: IoPricetagOutline },
    { href: "/admin/resenas", label: "Reseñas", Icon: IoStarOutline },
    { href: "/admin/preguntas", label: "Preguntas", Icon: IoHelpCircleOutline },
];

export function AdminNav() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-row gap-1 overflow-x-auto p-3 lg:flex-col" aria-label="Navegación de administración">
            {ITEMS.map(({ href, label, Icon, exact }) => {
                // "/admin/producto/x" (singular) también cuenta como parte de "Productos".
                const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`) || pathname.startsWith(`${href.replace(/s$/, "")}/`);
                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={clsx(
                            "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                            active ? "bg-amber-400/15 text-amber-300" : "text-ink hover:bg-cream-200"
                        )}
                    >
                        <Icon size={22} aria-hidden="true" />
                        <span>{label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
