import { getPaginatedOrders } from "@/actions/order/getPaginatedOrders";
import { auth } from "@/auth.config";
import Pagination from "@/components/utilComponents/Pagination";
import clsx from "clsx";
import Link from "next/link";
import { redirect } from "next/navigation";
import { IoCardOutline } from "react-icons/io5";
import HabilitarPedido from "../../../components/adminComponents/orderComponents/HabilitarPedido";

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
    const page = (await searchParams).page ?? 0;
    const res: Res = await getPaginatedOrders(size, Number(page));
    const session = await auth();
    if (session?.user.role !== "ADMIN") {
        redirect("/auth/login");
    }
    const orders: OrderPageable = res.orders!;
    return (
        <main className="flex  flex-col p-4 gap-5">
            <h1 className={`font-bold text-2xl 2xl:text-4xl   `}>Pedidos</h1>

            <div className=" flex flex-col h-full items-center gap-3">
                <table className="min-w-full  ">
                    <thead className="bg-gray-200 border-b">
                        <tr>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                #ID
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Nombre completo
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Estado
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Aprobar
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Opciones
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.content.map((order) => (
                            <tr key={order.id} className="bg-white border-b transition duration-300 ease-in-out hover:bg-gray-100">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id.split("-", 1)}</td>
                                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">{order.orderAddress.nombre}</td>
                                <td className="flex items-center text-sm  text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                                    <IoCardOutline className={clsx({ "text-green-800": order.paid, "text-red-800": !order.paid })} />
                                    <span
                                        className={clsx("mx-2", {
                                            "text-green-800": order.paid,
                                            "text-red-800": !order.paid,
                                        })}
                                    >
                                        {order.paid ? "Pagada" : "No Pagada"}
                                    </span>
                                </td>
                                <td>
                                    <HabilitarPedido idPedido={order.id} estado={order.controlled}></HabilitarPedido>
                                </td>
                                <td className="text-sm text-gray-900 font-light px-6 ">
                                    <Link href={`/pedidos/${order.id}`} className="hover:underline">
                                        Ver orden
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <Pagination totalPages={orders.totalPages} firstPage={orders.first} lastPage={orders.last}></Pagination>
            </div>
        </main>
    );
}
