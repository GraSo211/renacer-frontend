import Link from "next/link";
import { IoCartOutline } from "react-icons/io5";
import { GlowPanel } from "@/components/ui/GlowPanel";
import { PageHeading } from "@/components/ui/PageHeading";

export default function Page() {
    return (
        <main className="flex flex-col">
            <GlowPanel>
                <div className="flex flex-col items-center text-center">
                    <span className="mb-6 grid h-20 w-20 place-content-center rounded-full border border-white/10 bg-night-card text-amber-300 shadow-soft">
                        <IoCartOutline size={40} aria-hidden="true" />
                    </span>
                    <PageHeading
                        eyebrow="Tu compra"
                        title="Tu carrito está vacío"
                        description="Encendé tu próximo momento: explorá nuestras velas y aromas."
                        align="center"
                    />
                    <Link
                        href="/productos"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-amber-400 px-6 py-3 font-medium text-[color:var(--button-on-amber)] shadow-soft transition-colors hover:bg-amber-300"
                    >
                        Ir a la tienda
                    </Link>
                </div>
            </GlowPanel>
        </main>
    );
}
