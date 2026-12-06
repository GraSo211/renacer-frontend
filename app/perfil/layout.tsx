import type { Metadata } from "next";
import { noIndex } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Perfil",
    robots: noIndex,
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
