import Link from "next/link";
import { PageHeading } from "@/components/ui/PageHeading";
import { Badge } from "@/components/ui/Badge";
import { getAllOrders } from "@/actions/order/getAllOrders";
import { getProducts } from "@/actions/products/getProducts";
import { formatPrice } from "@/services/formatPrice";
import { isSettled } from "@/types/order";
import type { Product } from "@/types/product";

export const metadata = {
    title: "Resumen",
};

const LOW_STOCK = 3;

function Stat({ label, value, hint, href }: { label: string; value: string | number; hint?: string; href?: string }) {
    const body = (
        <div className="flex h-full flex-col gap-1 rounded-card border border-cream-200 bg-night-card p-5 shadow-soft transition-colors hover:border-amber-400/50">
            <span className="text-sm font-medium text-ink-soft">{label}</span>
            <span className="text-3xl font-semibold text-ink">{value}</span>
            {hint && <span className="text-xs text-ink-soft/70">{hint}</span>}
        </div>
    );
    return href ? <Link href={href}>{body}</Link> : body;
}

export default async function AdminHome() {
    const [ordersRes, productsRes] = await Promise.all([getAllOrders(), getProducts({ size: 200 })]);

    const orders = ordersRes.orders;
    const now = new Date();
    const thisMonth = orders.filter((o) => {
        const d = new Date(o.created_at);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const monthSales = thisMonth.filter(isSettled).reduce((sum, o) => sum + o.total, 0);
    const pending = orders.filter((o) => !isSettled(o));
    const recent = orders.slice(0, 5);

    const products: Product[] = productsRes.ok ? productsRes.products.content : [];
    const lowStock = products.filter((p) => (p.stock ?? 0) <= LOW_STOCK).sort((a, b) => (a.stock ?? 0) - (b.stock ?? 0));

    return (
        <main className="flex flex-col gap-6">
            <PageHeading eyebrow="Administración" title="Resumen" className="mb-0" />

            {!ordersRes.ok && (
                <p role="alert" className="font-semibold text-terracotta-600">
                    No se pudieron cargar los pedidos. Probá de nuevo en un rato.
                </p>
            )}

            <section aria-label="Indicadores" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Stat label="Pedidos por revisar" value={pending.length} hint="Sin pago ni aprobación" href="/admin/pedidos" />
                <Stat label="Pedidos del mes" value={thisMonth.length} />
                <Stat label="Ventas del mes" value={formatPrice(monthSales)} hint="Pagados o aprobados" />
                <Stat label="Stock bajo" value={lowStock.length} hint={`${LOW_STOCK} unidades o menos`} href="/admin/productos" />
            </section>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <section className="rounded-card border border-cream-200 bg-night-card p-5 shadow-soft">
                    <h2 className="mb-3 text-lg font-semibold text-ink">Últimos pedidos</h2>
                    {recent.length === 0 ? (
                        <p className="text-sm text-ink-soft">Todavía no hay pedidos.</p>
                    ) : (
                        <ul className="divide-y divide-white/5">
                            {recent.map((o) => (
                                <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                                    <Link href={`/pedidos/${o.id}`} className="min-w-0 truncate text-sm font-medium text-ink hover:text-amber-300">
                                        #{o.id.split("-", 1)} · {o.orderAddress?.nombre ?? "—"}
                                    </Link>
                                    <span className="flex shrink-0 items-center gap-3">
                                        <span className="text-sm font-semibold text-ink">{formatPrice(o.total)}</span>
                                        <Badge tone={isSettled(o) ? "sage" : "terracotta"}>{isSettled(o) ? "Cobrado" : "Pendiente"}</Badge>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="rounded-card border border-cream-200 bg-night-card p-5 shadow-soft">
                    <h2 className="mb-3 text-lg font-semibold text-ink">Productos con poco stock</h2>
                    {lowStock.length === 0 ? (
                        <p className="text-sm text-ink-soft">Todo el catálogo tiene stock suficiente.</p>
                    ) : (
                        <ul className="divide-y divide-white/5">
                            {lowStock.slice(0, 8).map((p) => (
                                <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                                    <Link href={`/admin/producto/${p.slug}`} className="min-w-0 truncate text-sm font-medium text-ink hover:text-amber-300">
                                        {p.name}
                                    </Link>
                                    {(p.stock ?? 0) === 0 ? <Badge tone="neutral" className="bg-brown-800 text-white">AGOTADO</Badge> : <Badge tone="amber">{p.stock} u.</Badge>}
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </main>
    );
}
