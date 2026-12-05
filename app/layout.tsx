import type { Metadata, Viewport } from "next";
import { Great_Vibes, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "../components/layoutComponents/Header";
import { SideBar } from "../components/layoutComponents/SideBar";
import Footer from "../components/layoutComponents/Footer";
import { Provider } from "@/components/providers/Provider";
import { Analytics } from "@vercel/analytics/react"
const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
    display: "swap",
});
const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    style: ["normal", "italic"],
    variable: "--font-playfair",
    display: "swap",
});
const greatVibes = Great_Vibes({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-great-vibes",
    display: "swap",
});
export const metadata: Metadata = {
    title: {
        template: "%s | Renacer - Tienda de Velas y Aromas",
        default: "Renacer - Tienda de Velas y Aromas",
    },
    openGraph: {
        images: "https://res.cloudinary.com/dwseaaok1/image/upload/v1742997262/renacer/cip6urthyxzw9owfwom0.png",
    },
    authors: { name: "GraSo" },
    description:
        "Descubre una experiencia sensorial única en nuestra tienda de velas y aromas! Sumérgete en un mundo de fragancias cautivadoras y velas artesanales diseñadas para deleitar tus sentidos. Desde suaves aromas florales hasta fragancias exóticas y reconfortantes, nuestra colección te transportará a lugares lejanos y momentos especiales. Explora nuestra amplia selección de velas perfumadas, difusores de aroma, aceites esenciales y más, todo cuidadosamente elaborado para elevar tu hogar y tu estado de ánimo. Déjate llevar por el poder de los aromas y encuentra el equilibrio perfecto entre relajación, energía y bienestar en nuestra tienda de velas y aromas. ¡Haz de cada momento una experiencia inolvidable con nuestros productos de alta calidad!",
    
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className={`${montserrat.variable} ${playfair.variable} ${greatVibes.variable}`}>
            <body className="home-theme z-50 antialiased flex min-h-dvh flex-col">
                <Provider>
                    <Header />
                    <SideBar />
                    <div className="flex flex-1 flex-col [&>main]:flex-1">{children}</div>
                    <Analytics />
                    <Footer />
                </Provider>
            </body>
        </html>
    );
}
