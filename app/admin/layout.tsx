import type { Metadata } from "next";
import { noIndex } from "@/lib/seo";
import Link from "next/link";
import { GiCandleHolder } from "react-icons/gi";
import { BiSolidSprayCan } from "react-icons/bi";
import { IoHelpCircleOutline, IoTicketOutline } from "react-icons/io5";
import { FaUsers } from "react-icons/fa6";

export const metadata: Metadata = {
    title: { template: "%s | Admin Renacer", default: "Admin" },
    robots: noIndex,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-dvh flex-col lg:flex-row">
            {/* Navegación lateral */}
            <aside className="w-full shrink-0 border-b border-cream-200 bg-night-card lg:w-60 lg:border-b-0 lg:border-r">
                <nav className="flex flex-row gap-1 p-3 lg:flex-col" aria-label="Navegación de administración">
                    <Link
                        href="/admin/productos"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream-200"
                    >
                        <GiCandleHolder size={22} aria-hidden="true" />
                        <span>Productos</span>
                    </Link>
                    <Link
                        href="/admin/aromas"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream-200"
                    >
                        <BiSolidSprayCan size={22} aria-hidden="true" />
                        <span>Aromas</span>
                    </Link>
                    <Link
                        href="/admin/pedidos"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream-200"
                    >
                        <IoTicketOutline size={22} aria-hidden="true" />
                        <span>Pedidos</span>
                    </Link>
                    <Link
                        href="/admin/usuarios"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream-200"
                    >
                        <FaUsers size={22} aria-hidden="true" />
                        <span>Usuarios</span>
                    </Link>
                    <Link
                        href="/admin/preguntas"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream-200"
                    >
                        <IoHelpCircleOutline size={22} aria-hidden="true" />
                        <span>Preguntas</span>
                    </Link>
                </nav>
            </aside>

            {/* Contenido */}
            <div className="flex-1 bg-cream-50 p-4 lg:p-8">{children}</div>
        </div>
    );
}
