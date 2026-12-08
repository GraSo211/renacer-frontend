import { PageHeading } from "@/components/ui/PageHeading";
import { getOrdersByUser } from "@/actions/order/getOrdersByUser";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import OrderStatus from "@/components/pedidosComponents/OrderStatus";
import { formatPrice } from "@/services/formatPrice";

export const metadata: Metadata = {
    title: "Pedidos",
};

interface Order {
    id: string;
    subTotal: number;
    tax: number;
    total: number;
    itemsInOrder: number;
    created_at: string; // ISO date string
    updated_at: string; // ISO date string
    user: User;
    orderItems: OrderItem[];
    orderAddress: OrderAddress;
    paid: boolean;
    controlled:boolean
}
interface User {
    id: string;
}

interface Res {
    orders?: Order[];
    ok: boolean;
    unauthenticated?: boolean;
    message?: string;
}

interface OrderItem {
    id: string;
    quantity: number;
    price: number;
    color: string;
    aroma: string;
    product: Product;
}

interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    images: string[];
    price: number;
    slug: string;
    created_at: string;
    updated_at: string;
}

interface OrderAddress {
    id: string;
    nombre: string;
    apellido: string;
    direccion: string;
    codigoPostal: string;
    ciudad: string;
    provincia: string;
    pais: string;
    telefono: string;
}

export default async function page() {
    const res: Res = await getOrdersByUser();
    if (res.unauthenticated) {
        redirect("/auth/login");
    }
    const orders: Order[] = res.orders ?? [];
    return (
        <main className="mx-auto flex w-full max-w-[1000px] flex-col px-6 pb-16 sm:px-10">
            <PageHeading eyebrow="Mi cuenta" title="Mis pedidos" className="mt-8" />

            {!res.ok ? (
                <p role="alert" className="rounded-card border border-terracotta-300 bg-night-card p-6 text-ink">
                    {res.message ?? "No se pudieron cargar los pedidos."} Probá de nuevo en unos minutos.
                </p>
            ) : orders.length === 0 ? (
                <div className="flex flex-col items-start gap-3 rounded-card border border-cream-200 bg-night-card p-6">
                    <p className="text-ink">Todavía no hiciste ningún pedido.</p>
                    <Link href="/productos" className="text-sm text-amber-300 underline-offset-4 hover:underline">
                        Ir a la tienda
                    </Link>
                </div>
            ) : (
                <>
                <ul className="flex flex-col gap-3 md:hidden">
                    {orders.map((order) => (
                        <li key={order.id} className="rounded-card border border-cream-200 bg-night-card p-4">
                            <div className="flex items-center justify-between gap-3">
                                <span className="font-mono text-ink">#{order.id.split("-", 1)}</span>
                                <span className="text-sm tabular-nums text-ink-soft">{formatDate(order.created_at)}</span>
                            </div>
                            <p className="mt-1 truncate text-sm text-ink-soft">
                                {order.orderAddress.nombre} {order.orderAddress.apellido}
                            </p>
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                                <OrderStatus paid={order.paid} controlled={order.controlled} />
                                <span className="tabular-nums text-ink">{formatPrice(order.total)}</span>
                            </div>
                            <Link href={`/pedidos/${order.id}`} className="mt-3 inline-block text-sm text-amber-300 underline-offset-4 hover:underline">
                                Ver pedido
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="hidden overflow-x-auto rounded-card border border-cream-200 bg-night-card md:block">
                    <table className="min-w-full text-sm">
                        <thead className="border-b border-cream-200 text-left text-ink-soft">
                            <tr>
                                <th scope="col" className="px-5 py-3 font-medium">
                                    Pedido
                                </th>
                                <th scope="col" className="px-5 py-3 font-medium">
                                    Fecha
                                </th>
                                <th scope="col" className="px-5 py-3 font-medium">
                                    A nombre de
                                </th>
                                <th scope="col" className="px-5 py-3 font-medium">
                                    Estado
                                </th>
                                <th scope="col" className="px-5 py-3 text-right font-medium">
                                    Total
                                </th>
                                <th scope="col" className="px-5 py-3">
                                    <span className="sr-only">Detalle</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order.id} className="border-b border-cream-200 transition-colors last:border-0 hover:bg-cream-100">
                                    <td className="whitespace-nowrap px-5 py-4 font-mono text-ink">#{order.id.split("-", 1)}</td>
                                    <td className="whitespace-nowrap px-5 py-4 tabular-nums text-ink-soft">{formatDate(order.created_at)}</td>
                                    <td className="whitespace-nowrap px-5 py-4 text-ink-soft">
                                        {order.orderAddress.nombre} {order.orderAddress.apellido}
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-4">
                                        <OrderStatus paid={order.paid} controlled={order.controlled} />
                                    </td>
                                    <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums text-ink">{formatPrice(order.total)}</td>
                                    <td className="whitespace-nowrap px-5 py-4 text-right">
                                        <Link href={`/pedidos/${order.id}`} className="text-amber-300 underline-offset-4 hover:underline">
                                            Ver pedido
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                </>
            )}
        </main>
    );
}

const formatDate = (iso: string) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" });
};
