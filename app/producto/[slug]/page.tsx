export const revalidate = 10;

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
        <main className="mx-auto mb-20 grid max-w-[1400px] grid-cols-1 gap-3 px-4 md:mt-5 md:grid-cols-3 md:p-5">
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

            <div className="col-span-1 flex flex-col justify-between px-5 md:py-2">
                {/* Titulo */}
                <div className="flex items-start justify-between gap-3">
                    <div>
                        {category ? (
                            <Link
                                href={`/productos/${category.slug}`}
                                className="mb-2 inline-block text-xs font-medium uppercase tracking-[0.18em] text-amber-300 underline-offset-4 hover:underline"
                            >
                                {category.title}
                            </Link>
                        ) : (
                            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-amber-300">{product.category}</span>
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
                <div className="mt-2 flex flex-wrap items-center gap-2">
                    {product.stock === 0 && <Badge tone="neutral" className="bg-brown-800 text-white">AGOTADO</Badge>}
                    {product.onSale && <Badge tone="terracotta">{discountPercent(product) > 0 ? `-${discountPercent(product)}%` : "OFERTA"}</Badge>}
                    {product.isNew && <Badge tone="amber">NUEVO</Badge>}
                </div>

                {/* Precio */}
                <div className="mt-3 flex items-baseline gap-2">
                    <p className="text-amber-300 text-2xl font-bold">{formatPrice(displayPrice(product))}</p>
                    {product.onSale && (
                        <p className="text-lg text-ink-soft/60 line-through">
                            <span className="sr-only">Antes </span>
                            {formatPrice(product.price)}
                        </p>
                    )}
                </div>
                {product.onSale && product.saleEndsAt && (
                    <p className="mt-1 text-sm font-medium text-terracotta-300">Oferta válida hasta el {formatShortDate(product.saleEndsAt)}</p>
                )}

                <div className="my-4 h-px bg-cream-300"></div>

                {product.stock === 0 ? (
                    <div className="rounded-card border border-cream-300 bg-cream-100 p-4 text-center font-semibold text-ink-soft">
                        Producto sin stock por el momento
                    </div>
                ) : (
                    <AddToCart product={product} aromas={aromas.fragrances!} />
                )}

                {/* Descripcion */}
                <h2 className="mt-6 font-serif text-2xl text-ink">Descripción</h2>
                <p className="text-base text-ink-soft leading-relaxed">{product.description}</p>
            </div>

            <div className="col-span-full bg-cream-300 h-[1px]"></div>

            <ProductReviews productId={product.id} slug={product.slug} rating={product.rating} reviewCount={product.reviewCount} />

            <div className="col-span-full bg-cream-300 h-[1px]"></div>

            <section className="col-span-full flex w-4/5 flex-col items-center justify-center space-y-6 rounded-card border border-cream-200 bg-cream-100 p-8 text-center shadow-soft xl:w-full">
                <h2 className="font-serif text-3xl text-ink xl:text-4xl">Instrucciones de uso</h2>
                <p className="w-11/12 md:w-3/4 text-lg text-ink-soft leading-relaxed">
                    Para el primer uso, enciende la vela durante al menos <strong>tres horas</strong> o hasta que toda la superficie de cera se derrita por completo. Esto evita el efecto túnel y
                    prolonga la vida útil de la vela.
                </p>
                <p className="w-11/12 md:w-3/4 text-lg text-ink-soft leading-relaxed">
                    Si notas residuos de cera en los bordes, puedes removerlos suavemente con un utensilio o derretirlos cubriendo la vela con papel aluminio, dejando solo un pequeño orificio en la
                    parte superior. Esto ayuda a que la cera se distribuya de manera uniforme.
                </p>
                <p className="w-11/12 md:w-3/4 text-lg text-ink-soft leading-relaxed">
                    Antes de cada encendido, recorta el <strong>excedente del pabilo</strong> a no más de 5 mm para mantener una llama estable. Si la llama es demasiado débil, apaga la vela, deja que
                    la cera se solidifique y limpia el pabilo.
                </p>
                <p className="w-11/12 md:w-3/4 text-lg text-ink-soft leading-relaxed">
                    Si el pabilo queda sumergido en la cera al apagar la vela, usa un palillo o cuchara para levantarlo y centrarlo nuevamente.
                </p>
            </section>
        </main>
        </div>
    );
}
