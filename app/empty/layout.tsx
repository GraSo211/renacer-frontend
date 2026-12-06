import type { Metadata } from "next";
import { noIndex } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Carrito vacío",
    robots: noIndex,
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
