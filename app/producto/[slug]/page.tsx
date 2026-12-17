export const revalidate = 10;
// El backend en Koyeb (plan gratis) se duerme tras 1 h sin tráfico y tarda en despertar:
// darle a la página hasta 60 s (máximo de Vercel Hobby) en vez de cortar a los 10 s.
export const maxDuration = 60;

import Link from "next/link";
import type { Product } from "@/types/product";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { WishlistButton } from "@/components/productComponents/WishlistButton";

interface Props {
    params: Promise<{ slug: string }>;
}

import ImgCarousel from "@/components/productComponents/carouselImages/ImgCarousel";
import ImgMobileCarousel from "@/components/productComponents/carouselImages/ImgMobileCarousel";

import AddToCart from "@/components/productComponents/AddToCart";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, absoluteUrl, breadcrumbJsonLd, noIndex, toHttps, truncate } from "@/lib/seo";
import { getFragrances } from "@/actions/fragrances/getFragrances";
import { getProductBySlug } from "@/actions/products/getProductBySlug";
import { formatPrice } from "@/services/formatPrice";
import { discountPercent, displayPrice, formatShortDate } from "@/lib/productPromo";
import { getCategoryByValue } from "@/data/categories";
import { ProductReviews } from "@/components/reviewComponents/ProductReviews";
import { Stars } from "@/components/reviewComponents/Stars";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    // read route params
    const { slug }: { slug: string } = await params;

    // fetch data through the server action
    const res = await getProductBySlug(slug);

    if (!res.ok || !res.product) {
        return { title: "Producto no encontrado", robots: noIndex };
    }

    const product: Product = res.product;
    const category = getCategoryByValue(product.category);
    const url = `/producto/${product.slug}`;
    const title = category ? `${product.name} · ${category.title}` : product.name;
    const description = truncate(product.description || `${product.name}: vela artesanal de cera de soja hecha a mano por Renacer.`);
    const images = product.images.slice(0, 4).map((src) => ({ url: toHttps(src), alt: product.name }));

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { type: "website", title, description, url, images },
        twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    };
}

/** Datos estructurados de producto para resultados enriquecidos (precio, stock, imagen). */
function productJsonLd(product: Product) {
    const category = getCategoryByValue(product.category);
    // Con oferta que vence, el precio solo vale hasta ese día; si no, se declara un horizonte de 30 días.
    const validUntil = (product.onSale && product.saleEndsAt
        ? new Date(product.saleEndsAt)
        : new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
    )
        .toISOString()
        .slice(0, 10);

    return {
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": `${absoluteUrl(`/producto/${product.slug}`)}#product`,
        name: product.name,
        description: product.description,
        image: product.images.map(toHttps),
        sku: product.id,
        url: absoluteUrl(`/producto/${product.slug}`),
        category: category?.title,
        brand: { "@type": "Brand", name: SITE_NAME },
        ...(product.rating && product.reviewCount
            ? {
                  aggregateRating: {
                      "@type": "AggregateRating",
                      ratingValue: product.rating,
                      reviewCount: product.reviewCount,
                  },
              }
            : {}),
        offers: {
            "@type": "Offer",
            url: absoluteUrl(`/producto/${product.slug}`),
            priceCurrency: "ARS",
            price: displayPrice(product),
            priceValidUntil: validUntil,
            itemCondition: "https://schema.org/NewCondition",
            availability: product.stock === 0 ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
            seller: { "@id": `${SITE_URL}/#organization` },
        },
    };
}

export default async function Page({ params }: Props) {
    const { slug }: { slug: string } = await params;

    const res = await getProductBySlug(slug);

    if (!res.ok || !res.product) {
        notFound();
    }

    const product: Product = res.product;

    const aromas = await getFragrances();
    const category = getCategoryByValue(product.category);

    return (
        <div className="flex-1 bg-cream-50 text-ink">
        <JsonLd
            data={[
                productJsonLd(product),
                breadcrumbJsonLd([
                    { name: "Inicio", path: "/" },
                    { name: "Productos", path: "/productos" },
                    ...(category ? [{ name: category.title, path: `/productos/${category.slug}` }] : []),
                    { name: product.name, path: `/producto/${product.slug}` },
                ]),
            ]}
        />
        <main className="mx-auto mb-20 grid max-w-[1400px] grid-cols-1 gap-6 px-4 md:mt-5 md:grid-cols-3 md:gap-8 md:p-5">
            <div className="col-span-full">
                <Breadcrumbs
                    items={[
                        { label: "Inicio", href: "/" },
                        { label: "Productos", href: "/productos" },
                        ...(category ? [{ label: category.title, href: `/productos/${category.slug}` }] : []),
                        { label: product.name },
                    ]}
                />
            </div>

            {/* Imagenes */}
            <div className=" col-span-1 md:col-span-2  ">
                <ImgMobileCarousel images={product.images} title={product?.name} className="md:hidden block" />

                <ImgCarousel images={product.images} title={product?.name} className="hidden md:block" />
            </div>

            {/* Detalles */}

            <div className="col-span-1 flex flex-col px-1 md:sticky md:top-28 md:self-start md:px-0 md:py-2">
                {/* Titulo */}
                <div className="flex items-start justify-between gap-3">
                    <div>
                        {category ? (
                            <Link
                                href={`/productos/${category.slug}`}
                                className="mb-2 inline-block text-sm font-medium text-amber-300 underline-offset-4 hover:underline"
                            >
                                {category.title}
                            </Link>
                        ) : (
                            <span className="mb-2 block text-sm font-medium text-amber-300 lowercase first-letter:uppercase">{product.category}</span>
                        )}
                        <h1 className="font-serif text-3xl leading-tight text-ink">{product.name}</h1>
                        {!!product.reviewCount && product.rating != null && (
                            <a href="#resenas" className="mt-1 inline-flex items-center gap-2 text-sm text-ink-soft underline-offset-4 hover:underline">
                                <Stars rating={product.rating} size={16} />
                                <span>
                                    {product.rating.toFixed(1)}
                                    <span className="sr-only"> de 5</span> ({product.reviewCount} {product.reviewCount === 1 ? "reseña" : "reseñas"})
                                </span>
                            </a>
                        )}
                    </div>
                    <WishlistButton productId={product.id} productName={product.name} />
                </div>

                {/* Badges + Categoria */}
                <div className="mt-3 flex flex-wrap items-center gap-2 empty:hidden">
                    {product.stock === 0 && <Badge tone="neutral" className="bg-brown-800 text-white">Agotado</Badge>}
                    {product.onSale && <Badge tone="terracotta">{discountPercent(product) > 0 ? `-${discountPercent(product)}%` : "Oferta"}</Badge>}
                    {product.isNew && <Badge tone="amber">Nuevo</Badge>}
                </div>

                {/* Precio */}
                <div className="mt-4 flex items-baseline gap-2">
                    <p className="text-2xl font-semibold tabular-nums text-amber-300">{formatPrice(displayPrice(product))}</p>
                    {product.onSale && (
                        <p className="text-lg tabular-nums text-ink-soft/60 line-through">
                            <span className="sr-only">Antes </span>
                            {formatPrice(product.price)}
                        </p>
                    )}
                </div>
                {product.onSale && product.saleEndsAt && (
                    <p className="mt-1 text-sm font-medium text-terracotta-300">Oferta válida hasta el {formatShortDate(product.saleEndsAt)}</p>
                )}

                <div className="my-6 h-px bg-cream-300"></div>

                {product.stock === 0 ? (
                    <div className="rounded-card border border-cream-300 bg-cream-100 p-4 text-center font-medium text-ink-soft">
                        Producto sin stock por el momento
                    </div>
                ) : (
                    <AddToCart product={product} aromas={aromas.fragrances!} />
                )}

                {/* Descripcion */}
                <h2 className="mt-8 font-serif text-2xl text-ink">Descripción</h2>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">{product.description}</p>
            </div>

            <div className="col-span-full h-px bg-cream-300"></div>

            <ProductReviews productId={product.id} slug={product.slug} rating={product.rating} reviewCount={product.reviewCount} />

            <div className="col-span-full h-px bg-cream-300"></div>

            <section aria-labelledby="instrucciones-titulo" className="col-span-full rounded-card border border-cream-200 bg-cream-100 p-6 sm:p-8">
                <div className="max-w-3xl">
                    <h2 id="instrucciones-titulo" className="font-serif text-3xl text-ink">
                        Instrucciones de uso
                    </h2>
                    <ol className="mt-6 flex flex-col gap-5">
                        {[
                            <>
                                Para el primer uso, encendé la vela durante al menos <strong className="font-medium text-ink">tres horas</strong> o hasta que toda la superficie de cera se
                                derrita por completo. Esto evita el efecto túnel y prolonga la vida útil de la vela.
                            </>,
                            <>
                                Si notás residuos de cera en los bordes, podés removerlos suavemente con un utensilio o derretirlos cubriendo la vela con papel aluminio, dejando solo un pequeño
                                orificio en la parte superior. Esto ayuda a que la cera se distribuya de manera uniforme.
                            </>,
                            <>
                                Antes de cada encendido, recortá el <strong className="font-medium text-ink">excedente del pabilo</strong> a no más de 5 mm para mantener una llama estable. Si la
                                llama es demasiado débil, apagá la vela, dejá que la cera se solidifique y limpiá el pabilo.
                            </>,
                            <>Si el pabilo queda sumergido en la cera al apagar la vela, usá un palillo o cuchara para levantarlo y centrarlo nuevamente.</>,
                        ].map((paso, i) => (
                            <li key={i} className="grid grid-cols-[32px_1fr] gap-3">
                                <span aria-hidden="true" className="font-serif text-xl leading-7 text-amber-300 tabular-nums">
                                    {i + 1}
                                </span>
                                <p className="leading-7 text-ink-soft">{paso}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </main>
        </div>
    );
}
