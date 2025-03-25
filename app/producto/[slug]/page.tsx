export const revalidate = 10;
export const dynamic = "force-static";
interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    images: string[];
    slug: string;
}

interface Props {
    params: Promise<{ slug: string }>;
}

interface Res {
    ok: boolean;
    fragrances?: Aroma[];
}

interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

export async function generateMetadata({ params }: Props,): Promise<Metadata> {
    // read route params
    const { slug }: { slug: string } = await params;

    // fetch data
    const response = await fetch(`${process.env.BACKEND_URL}/api/products/slug/${slug}`);
    const product = await response.json();


    return {
        title: product.name ,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [product.images[0]],
        },
    };
}

import ImgCarousel from "@/components/productComponents/carouselImages/ImgCarousel";
import ImgMobileCarousel from "@/components/productComponents/carouselImages/ImgMobileCarousel";

import AddToCart from "@/components/productComponents/AddToCart";
import notFound from "@/app/not-found";
import { Metadata } from "next";
import { getFragrances } from "@/actions/fragrances/getFragrances";

export default async function Page({ params }: Props) {
    const { slug }: { slug: string } = await params;
    let product: Product | null = null;
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/products/slug/${slug}`);

        if (!response.ok) {
            return notFound();
        }

        product = await response.json();

        if (!product) {
            return notFound();
        }
    } catch (e) {
        console.log(e);
        return notFound();
    }

    const aromas: Res = await getFragrances();


    return (
        <main className="md:mt-5 mb-20  grid grid-cols-1  md:p-5 max-w-[1400px] mx-auto md:grid-cols-3 gap-3 ">
            {/* Imagenes */}
            <div className=" col-span-1 md:col-span-2  ">
                <ImgMobileCarousel images={product.images} title={product?.name} className="md:hidden block" />

                <ImgCarousel images={product.images} title={product?.name} className="hidden md:block" />
            </div>

            {/* Detalles */}

            <div className=" col-span-1 px-5">
                {/* Titulo */}
                <h1 className="font-bold antialiased text-xl   ">{product.name}</h1>

                {/* Categoria  */}
                <h2 className="font-bold  text-base ">{product.category}</h2>

                {/* Precio */}
                <p className="text-red-600 text-base  font-bold ">$ {product.price}</p>

                <AddToCart product={product} aromas={aromas.fragrances!} ></AddToCart>

                {/* Descripcion */}
                <h3 className="font-bold mt-2">Descripción</h3>
                <p className=" text-base">{product.description}</p>
            </div>

            <div className="col-span-full  bg-gray-200 h-[1px] "></div>

            <section className="w-4/5 xl:w-full flex flex-col col-span-full items-center justify-center text-center space-y-6 p-6 bg-white shadow-lg rounded-2xl">
                <h3 className="text-3xl xl:text-5xl font-semibold text-gray-800">Instrucciones de Uso</h3>
                <p className="w-11/12 md:w-3/4 text-lg text-gray-700 leading-relaxed">
                    Para el primer uso, enciende la vela durante al menos <strong>tres horas</strong> o hasta que toda la superficie de cera se derrita por completo. Esto evita el efecto túnel y
                    prolonga la vida útil de la vela.
                </p>
                <p className="w-11/12 md:w-3/4 text-lg text-gray-700 leading-relaxed">
                    Si notas residuos de cera en los bordes, puedes removerlos suavemente con un utensilio o derretirlos cubriendo la vela con papel aluminio, dejando solo un pequeño orificio en la
                    parte superior. Esto ayuda a que la cera se distribuya de manera uniforme.
                </p>
                <p className="w-11/12 md:w-3/4 text-lg text-gray-700 leading-relaxed">
                    Antes de cada encendido, recorta el <strong>excedente del pabilo</strong> a no más de 5 mm para mantener una llama estable. Si la llama es demasiado débil, apaga la vela, deja que
                    la cera se solidifique y limpia el pabilo.
                </p>
                <p className="w-11/12 md:w-3/4 text-lg text-gray-700 leading-relaxed">
                    Si el pabilo queda sumergido en la cera al apagar la vela, usa un palillo o cuchara para levantarlo y centrarlo nuevamente.
                </p>
            </section>
        </main>
    );
}
