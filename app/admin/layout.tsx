import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth.config";
import { noIndex } from "@/lib/seo";
import { AdminNav } from "@/components/adminComponents/AdminNav";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
    title: { template: "%s | Admin Renacer", default: "Admin" },
    robots: noIndex,
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
        redirect("/auth/login");
    }

    return (
        <ToastProvider>
            <div className="flex min-h-dvh flex-col lg:flex-row">
                <aside className="w-full shrink-0 border-b border-cream-200 bg-night-card lg:w-60 lg:border-b-0 lg:border-r">
                    <AdminNav />
                </aside>
                <div className="min-w-0 flex-1 bg-cream-50 p-4 lg:p-8">{children}</div>
            </div>
        </ToastProvider>
    );
}
