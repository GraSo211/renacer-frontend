"use client";

interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    image: string[];
}

type ProductCart = {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string[];
    price: number;
    quantity: number;
    color: string;
    fragrance: string;
};


interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

interface Props {
    params: {
        producto: string;
    };
}

import Image from "next/image";

import { notFound } from "next/navigation";

import { useEffect, useState } from "react";

import QuantitySelector from "@/app/components/productComponents/QuantitySelector";
import ImgCarousel from "@/app/components/productComponents/carouselImages/ImgCarousel";
import ImgMobileCarousel from "@/app/components/productComponents/carouselImages/ImgMobileCarousel";

import { useCart } from "@/app/services/cart";
import { MdAddShoppingCart } from "react-icons/md";

export default function Page({ params }: Props) {
    const { producto } = params;

    const addToCart  = useCart((cart)=> cart.addToCart )

    const [product, setProduct] = useState<Product>();
    const [aromas, setAromas] = useState<Aroma[]>()

    const [colorSeleccionado, setColorSeleccionado] = useState("white");
    const [aromaSeleccionado, setAromaSeleccionado] = useState("Ninguno");

    const [cantproducts, setCantproducts] = useState(1);


    const addProductToCart = (product:Product)=>{
        const productCart: ProductCart = {...product, "quantity":cantproducts,"fragrance":aromaSeleccionado,"color":colorSeleccionado};
        addToCart(productCart)

    }

    useEffect(() => {
        async function fetchProducts() {
            await fetch(`http://localhost:3000/api/products/${producto}`)
                .then((response) => response.json())
                .then((data) => {
                    if (data.status === 404) {
                    } else {
                        setProduct(data);
                    }
                });
        }
        fetchProducts();

    }, []);

    useEffect(() => {
        fetch("http://localhost:3000/api/fragrances/")
            .then((response) => response.json())
            .then((data) => {
                setAromas(data);
            });

    }, []);

    /*function agregarAlCarrito(idP: string, nombreP: string, tipoP: string, imagenP: string, colorP: string, aromaP: string, cantidadP: number, precioP: number) {
        const productVenta = {
            id: idP,
            nombre: nombreP,
            tipo: tipoP,
            imagen: imagenP,
            color: colorP,
            aroma: aromaP,
            cantidad: cantidadP,
            precio: precioP,
        };
        añadirCarrito(productVenta);
        const carro = document.getElementById("carro");
        carro?.classList.remove("hidden");
        carro?.classList.add("absolute");
    }*/
    

    return (
        <main className="md:mt-5 mb-20 grid grid-cols-1 md:p-5 max-w-[1400px] mx-auto md:grid-cols-3 gap-3 ">

            {/* Imagenes */}
            <div className=" col-span-1 md:col-span-2  ">
                <ImgMobileCarousel images={[product?.image, "/images/velaC.webp"] || [""]} title={product?.name} className="md:hidden block" />

                <ImgCarousel images={[product?.image, "/images/velaC.webp"] || [""]} title={product?.name} className="hidden md:block" />
                
            </div>

            {/* Detalles */}

            <div className=" col-span-1 px-5">
                {/* Titulo */}
                <h1 className="font-bold antialiased text-xl   ">{product?.name.toUpperCase()}</h1>

                {/* Categoria  */}
                <h2 className="font-bold text-lg ">{product?.category}</h2>

                {/* Precio */}
                <p className="text-red-600 text-lg  font-bold ">$ {product?.price}</p>

                {/* Selector Color */}
                <p className="font-bold text-base full-hd:text-lg 2k:text-xl">Color</p>
                <div className="flex flex-row   w-4/5 gap-1 hd:w-full">
                    <select
                        onChange={(e) => {
                            setColorSeleccionado(e.currentTarget.value);
                        }}
                        className="w-4/5"
                    >
                        <option value={"white"}>Blanco</option>
                        <option value={"red"}>Rojo</option>
                        <option value={"blue"}>Azul</option>
                        <option value={"black"}>Negro</option>
                        <option value={"green"}>Verde</option>
                        <option value={"yellow"}>Amarillo</option>
                        <option value={"purple"}>Violeta</option>
                        <option value={"pink"}>Rosa</option>
                        <option value={"orange"}>Naranja</option>
                    </select>
                    <p className={` h-8 w-8 border border-black`} style={{ backgroundColor: `${colorSeleccionado}` }}></p>
                </div>

                {/* Selector Aroma */}
                <p className="font-bold text-base full-hd:text-lg 2k:text-xl">Aroma</p>
                
                <select
                    onChange={(e) => {
                        setAromaSeleccionado(e.currentTarget.value);
                    }}
                    className="w-4/5 h-8"
                >
                    <option value={"Ninguno"}>Sin Aroma</option>
                    {aromas?.map((aroma: Aroma) => (
                        <option key={aroma.id} value={aroma.name}>
                            {aroma.name}
                        </option>
                    ))}
                </select>

                {/* Selector Cantidad */}
                <p className="font-bold text-base full-hd:text-lg 2k:text-xl ">Cantidad:</p>
                <QuantitySelector setCantProducts={setCantproducts} ></QuantitySelector>

                {/* Agregar al Carro*/}
                <button
                    /*onClick={() => {
                                    if (product) agregarAlCarrito(product.id, product.name, product.category, product.image, colorSeleccionado, aromaSeleccionado, cantproducts, product.price);
                                }}*/
                    onClick={()=>addProductToCart(product!)}
                    className="flex flex-row justify-center items-center font-bold border mt-3   h-10 w-11/12 bg-blue-400 rounded-md self-center text-xs hover:bg-blue-500 hd:text-sm full-hd:text-base 2k:text-xl"
                >

                    <MdAddShoppingCart size={25} className="mr-2" />
                    Agregar al Carrito
                </button>

                {/* Descripcion */}
                <p className="font-bold text-base">{product?.description}</p>


            </div>

            <div className="col-span-full  bg-gray-200 h-[1px] "></div>

            <div className="col-span-full grid-cols-3 flex flex-col text-left w-4/5 hd:w-full">
                <h3 className="text-2xl hd:text-4xl">Instrucciones de uso</h3>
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
