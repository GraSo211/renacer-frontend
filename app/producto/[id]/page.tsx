interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    image: string[];
}

interface Props {
    params: {
        id: string;
    };
}

import ImgCarousel from "@/app/components/productComponents/carouselImages/ImgCarousel";
import ImgMobileCarousel from "@/app/components/productComponents/carouselImages/ImgMobileCarousel";

import AddToCart from "@/app/components/productComponents/AddToCart";


export default async function Page({ params }: Props) {
    const { id } = params;

    const product:Product = await fetch(`http://localhost:3000/api/products/id/${id}`)
    .then((response) => response.json())
    .then((data) => {
        return data;
    });

    return (
        <main className="md:mt-5 mb-20 grid grid-cols-1 md:p-5 max-w-[1400px] mx-auto md:grid-cols-3 gap-3 ">
            {/* Imagenes */}
            <div className=" col-span-1 md:col-span-2  ">
                <ImgMobileCarousel images={[product.image, "/images/velaC.webp"] } title={product?.name} className="md:hidden block" />

                <ImgCarousel images={[product.image, "/images/velaC.webp"]} title={product?.name} className="hidden md:block" />
            </div>

            {/* Detalles */}

            <div className=" col-span-1 px-5">
                {/* Titulo */}
                <h1 className="font-bold antialiased text-xl   ">{product.name.toUpperCase()}</h1>

                {/* Categoria  */}
                <h2 className="font-bold  text-base ">{product.category}</h2>

                {/* Precio */}
                <p className="text-red-600 text-base  font-bold ">$ {product.price}</p>

                <AddToCart></AddToCart>

                {/* Descripcion */}
                <p className="font-bold text-base">{product.description}</p>
            </div>

            <div className="col-span-full  bg-gray-200 h-[1px] "></div>

            <div className="col-span-full grid-cols-3 flex flex-col text-left w-4/5 xl:w-full">
                <h3 className="text-2xl xl:text-4xl">Instrucciones de uso</h3>
                <p>
                    Aconsejamos como primer uso, encender la vela un aproximado de 3 horas o hasta que la pileta de cera derretida llegue hasta los bordes. Esto hace que la vida promedio de la vela
                    dura mas, y que su posterior quemado sea correcto evitando el efecto tunel.
                    <br /> Cuando la cera derretida no llega hasta el borde del envase, esto genera un efecto de tunel de quemado, generando residuos de cera en los costados que es totalmente normal.
                    Para un mejor quemado remover ese exceso de cera con un utensillo y dejar la superficie de la misma plana. Es importante que cada vez que enciendas la vela esperes a que la cera
                    derretida llegue hasta los bordes, asi evitamos el efecto tunel. En caso que quieras apagarla antes puedes hacerlo! pero necesitas al dia siguiente con la cera ya en estado solido,
                    retirar los residuos que hayan quedado llegando a los bordes del recipiente. Te pasamos otro tip! si no tenes ganas de sacar el excedente de cera con un utensillo, podes encender
                    la vela y colocarle alrededor de la misma un foil de aluminio cubriendo toda su superficie y dejando un pequeño orificio abierto en la parte superior. Dejas que la vela caliente
                    hasta que toda la superficie este derretida, eso hara que la misma quede uniforme!. Es importante tambien que previo a cada encendido que recortes el excedente quemado del pabilo,
                    para que la llama sea uniforme. En caso que sea la primera vez que enciendes la vela, el pabilo no tiene que tener una longitud mayor a 5mm. Muchas veces (suele pasar mayormente en
                    los primeros encendidos) cuando encendemos nuestra Lovely George notamos que la llama es muy debil. En estos casos debemos apagar la vela, esperar a que solidifique la cera y con
                    un utensillo limpiar el pabilo (es decir, le cortamos el excedente y removemos cualquier tipo de impureza del mismo. Esto va a lograr que en el proximo encendido, la llama recupere
                    el tamaño normal. Es normal que luego de apagar la vela, en ocasiones el pabilo quede sumergido en la cera. Debes levantarlo con un palillo y centrarlo. En caso que la cera este
                    solidificada, debes desenterrarlo con algun utensillo (como por ejemplo una cuchara) y volver a centrarlo con tus dedos.
                </p>
            </div>
        </main>
    );
}
