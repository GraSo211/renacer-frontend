import { PageHeading } from "@/components/ui/PageHeading";
import { getPaginatedOrders } from "@/actions/order/getPaginatedOrders";
import { auth } from "@/auth.config";
import Pagination from "@/components/utilComponents/Pagination";
import clsx from "clsx";
import Link from "next/link";
import { redirect } from "next/navigation";
import { IoCardOutline } from "react-icons/io5";
import HabilitarPedido from "@/components/adminComponents/orderComponents/HabilitarPedido";
import { formatPrice } from "@/services/formatPrice";
import { Button } from "@/components/ui/Button";
import OrderStatusSelect from "@/components/adminComponents/orderComponents/OrderStatusSelect";
import type { OrderStatus } from "@/types/order";
import { AdminSearchForm } from "@/components/adminComponents/AdminSearchForm";

export const metadata = {
    title: "Pedidos",
};

interface OrderPageable {
    content: Order[];
    pageable: undefined;
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: undefined;
    numberOfElements: number;
    first: boolean;
    empty: boolean;
}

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
    controlled: boolean;
    status?: OrderStatus;
}
interface User {
    id: string;
}

interface Res {
    orders?: OrderPageable;
    ok: boolean;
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

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function page({ searchParams }: Props) {
    const size = 10;
    const params = await searchParams;
    const page = params.page ?? 0;
    const q = typeof params.q === "string" ? params.q : "";
    const status = typeof params.status === "string" ? params.status : "";
    const res: Res = await getPaginatedOrders(size, Number(page), { q, status });
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        redirect("/auth/login");
    }
    if (!res.ok || !res.orders) {
        return (
            <main className="flex flex-col gap-5">
                <PageHeading eyebrow="Administración" title="Pedidos" className="mb-0" />
                <p role="alert" className="font-semibold text-terracotta-600">
                    No se pudieron cargar los pedidos. Probá de nuevo en un rato.
                </p>
            </main>
        );
    }
    const orders: OrderPageable = res.orders;
    const dateFormat = new Intl.DateTimeFormat("es-AR", { dateStyle: "medium", timeStyle: "short" });
    return (
        <main className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
                <PageHeading eyebrow="Administración" title="Pedidos" className="mb-0" />
                <a href="/admin/pedidos/export" download>
                    <Button variant="outline" size="sm" type="button">Exportar CSV</Button>
                </a>
            </div>

            <AdminSearchForm
                q={q}
                placeholder="Buscar por # o nombre"
                resetHref="/admin/pedidos"
                selects={[
                    {
                        name: "status",
                        label: "Estado",
                        value: status,
                        options: [
                            { value: "", label: "Todos" },
                            { value: "PENDING", label: "Por revisar" },
                            { value: "SETTLED", label: "Cobrados" },
                        ],
                    },
                ]}
            />

            <div className="flex flex-col h-full items-center gap-3 overflow-x-auto rounded-card bg-night-card p-4 shadow-soft border border-cream-200">
                <table className="min-w-full">
                    <thead className="bg-cream-100 border-b border-cream-200">
                        <tr>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">#ID</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Fecha</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Nombre completo</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Total</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Estado</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Aprobar</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Envío</th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Opciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.content.length === 0 && (
                            <tr>
                                <td colSpan={8} className="px-6 py-10 text-center text-sm text-ink-soft">{q || status ? "No hay pedidos con esos filtros." : "Todavía no hay pedidos."}</td>
                            </tr>
                        )}
                        {orders.content.map((order) => (
                            <tr key={order.id} className="border-b border-white/5 transition duration-300 ease-in-out hover:bg-white/[0.03]">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-ink">{order.id.split("-", 1)}</td>
                                <td className="text-sm text-ink-soft px-6 py-4 whitespace-nowrap">{dateFormat.format(new Date(order.created_at))}</td>
                                <td className="text-sm text-ink-soft px-6 py-4 whitespace-nowrap">{order.orderAddress?.nombre} {order.orderAddress?.apellido}</td>
                                <td className="text-sm font-semibold text-ink px-6 py-4 whitespace-nowrap">{formatPrice(order.total)}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span
                                        className={clsx(
                                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                                            order.paid ? "bg-sage-100 text-sage-700" : "bg-terracotta-100 text-[color:var(--badge-terracotta-text)]"
                                        )}
                                    >
                                        <IoCardOutline aria-hidden="true" />
                                        {order.paid ? "Pagada" : "No Pagada"}
                                    </span>
                                </td>
                                <td>
                                    <HabilitarPedido idPedido={order.id} estado={order.controlled} />
                                </td>
                                <td className="px-6">
                                    <OrderStatusSelect orderId={order.id} status={order.status ?? "RECEIVED"} />
                                </td>
                                <td className="text-sm text-ink-soft px-6">
                                    <Link href={`/pedidos/${order.id}`} className="font-semibold text-amber-300 hover:text-amber-200 hover:underline">
                                        Ver orden
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <Pagination totalPages={orders.totalPages} firstPage={orders.first} lastPage={orders.last} />
            </div>
        </main>
    );
}
