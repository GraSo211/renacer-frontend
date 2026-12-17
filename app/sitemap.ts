import type { MetadataRoute } from "next";
import { getProducts } from "@/actions/products/getProducts";
import { CATEGORIES } from "@/data/categories";
import { absoluteUrl, toHttps } from "@/lib/seo";
import type { Product, ProductPage } from "@/types/product";

export const revalidate = 3600;
// El backend en Koyeb (plan gratis) se duerme tras 1 h sin tráfico y tarda en despertar:
// darle a la página hasta 60 s (máximo de Vercel Hobby) en vez de cortar a los 10 s.
export const maxDuration = 60;

const PAGE_SIZE = 100;
const MAX_PAGES = 50;

/** Trae todos los productos paginando contra el backend. */
async function getAllProducts(): Promise<Product[]> {
    const all: Product[] = [];
    for (let page = 0; page < MAX_PAGES; page++) {
        const res: { ok: boolean; products?: ProductPage } = await getProducts({ page, size: PAGE_SIZE });
        if (!res.ok || !res.products) break;
        all.push(...res.products.content);
        if (res.products.last || res.products.content.length === 0) break;
    }
    return all;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date();
    const products = await getAllProducts();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
        { url: absoluteUrl("/productos"), lastModified: now, changeFrequency: "daily", priority: 0.9 },
        ...CATEGORIES.map((c) => ({
            url: absoluteUrl(`/productos/${c.slug}`),
            lastModified: now,
            changeFrequency: "daily" as const,
            priority: 0.8,
        })),
        { url: absoluteUrl("/aromas"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
        { url: absoluteUrl("/preguntas-frecuentes"), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ];

    const productRoutes: MetadataRoute.Sitemap = products
        .filter((p) => p.slug)
        .map((p) => ({
            url: absoluteUrl(`/producto/${p.slug}`),
            lastModified: p.updated_at ? new Date(p.updated_at) : now,
            changeFrequency: "weekly",
            priority: 0.8,
            images: p.images?.slice(0, 4).map(toHttps),
        }));

    return [...staticRoutes, ...productRoutes];
}
