export const revalidate = 10;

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
import notFound from "@/app/not-found";
import { Metadata } from "next";
import { getFragrances } from "@/actions/fragrances/getFragrances";
import { getProductBySlug } from "@/actions/products/getProductBySlug";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    // read route params
    const { slug }: { slug: string } = await params;

    // fetch data through the server action
    const res = await getProductBySlug(slug);

    if (!res.ok || !res.product) {
        return {
            title: "Producto no encontrado",
        };
    }

    const product: Product = res.product;

    return {
        title: product.name,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [product.images[0]],
        },
    };
}

export default async function Page({ params }: Props) {
    const { slug }: { slug: string } = await params;

    const res = await getProductBySlug(slug);

    if (!res.ok || !res.product) {
        return notFound();
    }

    const product: Product = res.product;

    const aromas = await getFragrances();

    return (
        <main className="md:mt-5 mb-20 grid grid-cols-1 md:p-5 max-w-[1400px] mx-auto md:grid-cols-3 gap-3 px-4">
            <div className="col-span-full">
                <Breadcrumbs
                    items={[
                        { label: "Inicio", href: "/" },
                        { label: "Productos", href: "/productos" },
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

            <div className=" col-span-1 px-5">
                {/* Titulo */}
                <div className="flex items-start justify-between gap-3">
                    <h1 className="font-bold antialiased text-2xl text-brown-800">{product.name}</h1>
                    <WishlistButton productId={product.id} productName={product.name} />
                </div>

                {/* Badges + Categoria */}
                <div className="mt-2 flex flex-wrap items-center gap-2">
                    {product.stock === 0 && <Badge tone="neutral" className="bg-brown-800 text-white">AGOTADO</Badge>}
                    {product.badge === "NUEVO" && <Badge tone="amber">NUEVO</Badge>}
                    {product.badge === "OFERTA" && <Badge tone="terracotta">OFERTA</Badge>}
                    <span className="font-semibold text-base text-amber-600 uppercase tracking-wide">{product.category === "MOLDE" ? "Molde" : "Envase"}</span>
                </div>

                {/* Precio */}
                <div className="mt-3 flex items-baseline gap-2">
                    {product.salePrice && product.salePrice < product.price ? (
                        <>
                            <p className="text-terracotta-600 text-2xl font-bold">$ {product.salePrice}</p>
                            <p className="text-lg text-ink-soft/60 line-through">$ {product.price}</p>
                        </>
                    ) : (
                        <p className="text-terracotta-600 text-2xl font-bold">$ {product.price}</p>
                    )}
                </div>

                <div className="my-4 h-px bg-cream-300"></div>

                {product.stock === 0 ? (
                    <div className="rounded-card border border-cream-300 bg-cream-100 p-4 text-center font-semibold text-ink-soft">
                        Producto sin stock por el momento
                    </div>
                ) : (
                    <AddToCart product={product} aromas={aromas.fragrances!} />
                )}

                {/* Descripcion */}
                <h3 className="font-bold mt-6 text-lg text-brown-800">Descripción</h3>
                <p className="text-base text-ink-soft leading-relaxed">{product.description}</p>
            </div>

            <div className="col-span-full bg-cream-300 h-[1px]"></div>

            <section className="w-4/5 xl:w-full flex flex-col col-span-full items-center justify-center text-center space-y-6 p-8 bg-white shadow-soft rounded-card border border-cream-200">
                <h3 className="text-3xl xl:text-4xl font-semibold text-brown-800">Instrucciones de Uso</h3>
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
    );
}
