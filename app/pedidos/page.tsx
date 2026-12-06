import { PageHeading } from "@/components/ui/PageHeading";
import { getOrdersByUser } from "@/actions/order/getOrdersByUser";
import type { Metadata } from "next";
import clsx from "clsx";
import Link from "next/link";
import { redirect } from "next/navigation";
import { IoCardOutline } from "react-icons/io5";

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

interface Res{
    orders?:Order[],
    ok:boolean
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
    if(!res.ok){
        redirect("/auth/login")
    }
    const orders:Order[] = res.orders!;
    return (
        <main className="flex flex-col p-4 gap-5 max-w-[1000px] mx-auto w-full">
            <PageHeading eyebrow="Mi cuenta" title="Mis pedidos" className="mt-4 mb-0" />

            <div className="mb-10 overflow-x-auto rounded-card bg-night-card shadow-soft border border-cream-200">
                <table className="min-w-full">
                    <thead className="bg-cream-100 border-b border-cream-200">
                        <tr>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">
                                #ID
                            </th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">
                                Nombre completo
                            </th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">
                                Estado
                            </th>
                            <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">
                                Opciones
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id} className="border-b border-white/5 transition duration-300 ease-in-out hover:bg-white/[0.03]">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-ink">{order.id.split("-", 1)}</td>
                                <td className="text-sm text-ink-soft font-light px-6 py-4 whitespace-nowrap">{order.orderAddress.nombre}</td>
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
                                <td className="text-sm text-ink-soft font-light px-6">
                                    <Link href={`/pedidos/${order.id}`} className="font-semibold text-amber-300 hover:text-amber-200 hover:underline">
                                        Ver orden
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    );
}
