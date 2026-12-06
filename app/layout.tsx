import type { Metadata, Viewport } from "next";
import { Great_Vibes, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "../components/layoutComponents/Header";
import { SideBar } from "../components/layoutComponents/SideBar";
import Footer from "../components/layoutComponents/Footer";
import { Provider } from "@/components/providers/Provider";
import { Analytics } from "@vercel/analytics/react";
import { JsonLd } from "@/components/seo/JsonLd";
import {
    CONTACT_EMAIL,
    DEFAULT_OG_IMAGE,
    INSTAGRAM_URL,
    KEYWORDS,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
} from "@/lib/seo";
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
    metadataBase: new URL(SITE_URL),
    title: {
        template: `%s | ${SITE_NAME}`,
        default: `${SITE_NAME} | Velas artesanales de soja`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: KEYWORDS,
    authors: [{ name: "Renacer", url: SITE_URL }],
    creator: "Renacer",
    publisher: "Renacer",
    category: "shopping",
    formatDetection: { telephone: false, email: false, address: false },
    openGraph: {
        type: "website",
        locale: "es_AR",
        siteName: SITE_NAME,
        title: `${SITE_NAME} | Velas artesanales de soja`,
        description: SITE_DESCRIPTION,
        images: [{ url: DEFAULT_OG_IMAGE, alt: "Velas artesanales Renacer" }],
    },
    twitter: {
        card: "summary_large_image",
        title: `${SITE_NAME} | Velas artesanales de soja`,
        description: SITE_DESCRIPTION,
        images: [DEFAULT_OG_IMAGE],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
            { url: "/icons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        ],
        apple: [{ url: "/icons/apple-icon-180x180.png", sizes: "180x180" }],
    },
    ...(process.env.GOOGLE_SITE_VERIFICATION && {
        verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    }),
};

const siteJsonLd = [
    {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icons/android-icon-192x192.png`,
        email: CONTACT_EMAIL,
        sameAs: [INSTAGRAM_URL],
    },
    {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "es-AR",
        publisher: { "@id": `${SITE_URL}/#organization` },
        potentialAction: {
            "@type": "SearchAction",
            target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/buscar?q={search_term_string}` },
            "query-input": "required name=search_term_string",
        },
    },
];

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#0a0908",
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es-AR" className={`${montserrat.variable} ${playfair.variable} ${greatVibes.variable}`}>
            <body className="home-theme z-50 antialiased flex min-h-dvh flex-col">
                <JsonLd data={siteJsonLd} />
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
