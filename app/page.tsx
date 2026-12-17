import type { Metadata } from "next";
import Carrousel from "../components/homeComponents/Carrousel";
import { BrandPromise } from "../components/homeComponents/BrandPromise";
import { Categories } from "../components/homeComponents/Categories";
import { Intentions } from "../components/homeComponents/Intentions";
import { PromoProducts } from "../components/homeComponents/PromoProducts";
import { FeaturedProducts } from "../components/homeComponents/FeaturedProducts";
import { CustomCandleInvite } from "../components/homeComponents/CustomCandleInvite";
import { Testimonials } from "../components/homeComponents/Testimonials";
import { Newsletter } from "../components/homeComponents/Newsletter";

export const metadata: Metadata = {
    alternates: { canonical: "/" },
    openGraph: { url: "/" },
};

// Las ofertas vencen por fecha: refrescar seguido para no mostrar una vencida por mucho tiempo.
export const revalidate = 600;
// El backend en Koyeb (plan gratis) se duerme tras 1 h sin tráfico y tarda en despertar:
// darle a la página hasta 60 s (máximo de Vercel Hobby) en vez de cortar a los 10 s.
export const maxDuration = 60;

/**
 * Portada "de la noche a la luz": el hero oscuro y, al bajar, las secciones
 * cálidas (dawn-theme) con la estética de Instagram.
 */
export default async function Home() {
    return (
        <main className="w-full text-ink">
            {/* Hero — banner a pantalla completa */}
            <div className="relative w-full overflow-hidden">
                <Carrousel />
                {/* Desvanece el borde del hero (su color cambia por escena) hacia el inicio del amanecer */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-b from-transparent to-[#0a0908]"
                />
            </div>

            {/* Amanecer: del oscuro al crema */}
            <BrandPromise />

            <div className="dawn-theme bg-[#f6efe4] text-[#2b211a]">
                <Categories />
                <Intentions />
                <PromoProducts promo="NUEVO" />
                <PromoProducts promo="OFERTA" />
                <FeaturedProducts />
            </div>

            <CustomCandleInvite />

            <div className="dawn-theme bg-[#f6efe4] text-[#2b211a]">
                <Testimonials />
                <Newsletter />
            </div>
        </main>
    );
}
