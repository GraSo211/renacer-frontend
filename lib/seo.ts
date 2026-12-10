/**
 * Datos de SEO compartidos (metadata, sitemap, robots y JSON-LD).
 *
 * La URL pública sale de NEXT_PUBLIC_SITE_URL; en Vercel, si no está definida,
 * se usa el dominio de producción que Vercel inyecta.
 */
const rawSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_NAME = "Renacer Velas y Aromas";

export const SITE_DESCRIPTION =
    "Velas artesanales de cera de soja hechas a mano en Argentina. Velas aromáticas en envase y de molde con fragancias únicas para tu hogar. Comprá online.";

/** Imagen social por defecto (1200x630, app/opengraph-image.jpg). Las páginas que definen su propio openGraph/twitter deben repetirla. */
export const SHARE_IMAGES = [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Vela artesanal de soja Renacer sobre un tronco con piñas" }];

export const INSTAGRAM_URL = "https://instagram.com/renacer.velasyaromas";
export const CONTACT_EMAIL = "renacervelasyaromas@gmail.com";

export const KEYWORDS = [
    "velas artesanales",
    "velas aromáticas",
    "velas de soja",
    "velas en envase",
    "velas de molde",
    "velas hechas a mano",
    "aromas para el hogar",
    "regalos",
    "velas Argentina",
    "Renacer",
];

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Recorta una descripción a ~160 caracteres sin cortar palabras. */
export function truncate(text: string | undefined | null, max = 160) {
    const clean = (text ?? "").replace(/\s+/g, " ").trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max - 1);
    return `${cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : cut.length)}…`;
}

/** Metadata para páginas privadas o sin valor de búsqueda. */
export const noIndex = { index: false, follow: false } as const;

export interface BreadcrumbEntry {
    name: string;
    path: string;
}

export const breadcrumbJsonLd = (items: BreadcrumbEntry[]) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: absoluteUrl(item.path),
    })),
});

/** Las imágenes de Cloudinary a veces llegan como http://; para SEO siempre https. */
export const toHttps = (url: string) => url.replace(/^http:\/\//, "https://");
