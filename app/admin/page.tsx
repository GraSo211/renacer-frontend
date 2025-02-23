"use client";

interface Aroma {
    id: number;
    name: string;
    description: string;
    image: string;
}

interface Producto {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
    price: number;
}

import { useState, useEffect, useRef } from "react";
import DragAndDrop from "../../components/utilComponents/DragAndDrop"

export default function Page() {
    const [aromas, setAroma] = useState<Aroma[] | undefined>([]);
    const [productos, setProducto] = useState<Producto[] | undefined>([]);
    const [productoMod, setProductoMod] = useState<string[]>([]);
    const [aromaMod, setAromaMod] = useState<string[]>([]);
    const [token, setToken] = useState<string | null>("");

    const modificarProducto = useRef<HTMLFormElement | null>(null);
    const modificarAroma = useRef<HTMLFormElement | null>(null);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const storedToken = localStorage.getItem("token");
            if (storedToken) {
                setToken(storedToken);
            }
        }
    }, []);

    useEffect(() => {
        fetch("http://localhost:3000/api/fragrances/")
            .then((res) => {
                res.json().then((data) => {
                    setAroma(data);
                });
            })
            .catch((error) => {
                console.error("Error al obtener los aromas:", error);
            });
    }, []);

    useEffect(() => {
        fetch("http://localhost:3000/api/products/")
            .then((res) => {
                res.json().then((data) => {
                    setProducto(data);
                });
            })
            .catch((error) => {
                console.error("Error al obtener los productos:", error);
            });
    }, []);

    function eliminarProducto(id: string) {
        fetch(`http://localhost:3000/productos/${id}`, { method: "DELETE", headers: { "x-access-token": `${token}` } }).catch((error) => {
            console.error("Error al eliminar el producto:", error);
        });
    }

    function eliminarAroma(id: string) {
        fetch(`http://localhost:3000/aromas/${id}`, { method: "DELETE", headers: { "x-access-token": `${token}` } }).catch((error) => {
            console.error("Error al eliminar el aroma:", error);
        });
    }
    return (
        <main>
            {token !== "" ? (
                <main className="flex flex-col w-full min-h-screen justify-center items-center">
                    <form
                        encType="multipart/form-data"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const dataEntry = new FormData(e.currentTarget);
                            const productModel = JSON.stringify({
                                name: dataEntry.get("name"),
                                description: dataEntry.get("description"),
                                category: dataEntry.get("category"),
                                price: dataEntry.get("price"),
                            });

                            const image = dataEntry.get("image")!;
                            const formData = new FormData();
                            formData.append("productModel", new Blob([productModel], { type: "application/json" }));
                            formData.append("image", image);

                            fetch("http://localhost:3000/api/products/", {
                                method: "POST",
                                body: formData,
                                headers: { Authorization: `Bearer ${token}` },
                            }).catch((error) => {
                                console.error("Error al agregar producto", error);
                            });
                        }}
                        className="flex flex-col justify-around border mt-[5rem]  p-3  h-full mb-10 w-[90%]  hd:w-1/2"
                    >
                        <fieldset className="flex flex-col justify-center items-center gap-5">
                            <legend className=" font-bold text-2xl text-center hd:text-4xl">AGREGAR PRODUCTOS</legend>
                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    name:{" "}
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full"
                                        name="name"
                                        placeholder="name"
                                        pattern="(^[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ,]+(?:[,\s&][A-ZÁÉÍÓÚÜÑa-záéíóúüñ]+)*)"
                                        title="Solo letras, la primera letra de cada palabra mayuscula."
                                        required
                                    ></input>
                                </label>
                            </div>

                            <div className="border w-[80%]">
                                <legend className="font-bold">category</legend>
                                <label className="font-bold">
                                    Envase <input type="radio" id="envase" name="category" value="ENVASE" defaultChecked />
                                </label>
                                <label className="font-bold">
                                    Molde <input type="radio" id="molde" name="category" value="MOLDE" />
                                </label>
                            </div>

                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    description: <textarea id="description" className="w-full" name="description" placeholder="description"></textarea>
                                </label>
                            </div>

                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    price: ${" "}
                                    <input
                                        type="text"
                                        id="price"
                                        name="price"
                                        className="w-full"
                                        placeholder="price"
                                        pattern="\d+\.?\d+"
                                        title="Solo numeros, si es decimal separar con '.'."
                                        required
                                    ></input>
                                </label>
                            </div>

                            <div className="border w-[80%] text-xs">
                                <label className="font-bold">
                                    Subir image: <input type="file" id="image" name="image" required multiple></input>
                                </label>
                            </div>
                            
                            <DragAndDrop></DragAndDrop>
                            <input type="submit" className="border bg-red-500 w-[80%] hover:bg-red-600" value="AGREGAR"></input>
                        </fieldset>
                    </form>

                    <table className="w-11/12 p-3 border mb-[3rem] table-fixed border-separate border-slate-900 flex flex-col hd:table ">
                        <thead className="text-xl">
                            <tr className=" bg-blue-300  hidden hd:table-row hd:border">
                                <th className=" border-slate-600 hd:border">id</th>
                                <th className=" border-slate-600 hd:border">name</th>
                                <th className=" border-slate-600 hd:border">category</th>
                                <th className=" border-slate-600 hd:border">description</th>
                                <th className=" border-slate-600 hd:border w-24">price</th>
                                <th className=" border-slate-600 hd:border">image</th>
                                <th className=" border-slate-600 hd:border w-28 h-full">Modificar</th>
                                <th className=" border-slate-600 hd:border w-28">Eliminar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productos ? (
                                productos.map((producto) => (
                                    <tr key={producto.id} className="flex flex-col border-b-4 gap-5 border-black hd:table-row">
                                        <td className=" border-slate-600 mt-3 before:content-['id:_'] before:font-bold before:text-2xl before: hd:before:content-[''] hd:border ">{producto.id}</td>
                                        <td className=" border-slate-600 before:content-['name:_'] before:font-bold before:text-2xl hd:before:content-[''] hd:border">{producto.name}</td>
                                        <td className=" border-slate-600 before:content-['category:_'] before:font-bold before:text-2xl hd:before:content-[''] hd:border">{producto.category}</td>
                                        <td className=" border-slate-600 before:content-['description:_'] before:font-bold before:text-2xl hd:before:content-[''] hd:border">{producto.description}</td>
                                        <td className=" border-slate-600 before:content-['price:_'] before:font-bold before:text-2xl hd:before:content-[''] hd:border">${producto.price}</td>
                                        <td className=" border-slate-600 overflow-hidden before:content-['image:_'] before:font-bold before:text-2xl hd:before:content-[''] hd:border">
                                            {producto.image}
                                        </td>
                                        <td
                                            className=" border-slate-600  h-full  w-full    text-center border bg-green-400 hover:bg-green-400 hd:bg-transparent"
                                            onClick={() => {
                                                setProductoMod([producto.id, producto.name, producto.category, producto.description, producto.price.toString()]);

                                                if (modificarProducto.current) {
                                                    modificarProducto.current.scrollIntoView({ behavior: "smooth", block: "end"});
                                                    modificarProducto.current.classList.remove("pointer-events-none")
                                                }
                                            }}
                                        >
                                            ✏️
                                        </td>
                                        <td
                                            className=" border-slate-600 cursor-pointer mb-3 text-center border bg-red-400 hover:bg-red-400 hd:bg-transparent "
                                            onClick={() => eliminarProducto(producto.id)}
                                        >
                                            ❌
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <h2>No hay productos para mostrar</h2>
                            )}
                        </tbody>
                    </table>

                    <form
                        ref={modificarProducto}
                        encType="multipart/form-data"
                        onSubmit={(e) => {
                            e.preventDefault();

                            const formData = new FormData(e.currentTarget);

                            fetch(`http://localhost:3000/productos/${productoMod[0]}`, {
                                method: "PATCH",
                                body: formData,
                                headers: { "x-access-token": `${token}` },
                            }).catch((error) => {
                                console.error("Error al modificar producto", error);
                            });
                        }}
                        className="pointer-events-none flex flex-col justify-around border mt-[5rem]  p-3  h-full mb-10  hd:w-1/2"
                        
                    >
                        <fieldset className="flex flex-col justify-center items-center  gap-5">
                            <legend className="text-4xl text-center font-bold ">MODIFICAR PRODUCTOS</legend>
                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    id: <input type="text" id="id" name="id" placeholder="id" defaultValue={productoMod[0]} className="w-full" readOnly={true} required={true}></input>
                                </label>
                            </div>
                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    name:{" "}
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="name"
                                        defaultValue={productoMod[1]}
                                        className="w-full"
                                        pattern="(^[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ,]+(?:[,\s&][A-ZÁÉÍÓÚÜÑa-záéíóúüñ]+)*)"
                                        title="Solo letras, la primera letra de cada palabra mayuscula."
                                        required
                                    ></input>
                                </label>
                            </div>

                            <div className="border w-[80%]">
                                <legend className="font-bold">category</legend>
                                <label className="font-bold">
                                    Envase{" "}
                                    <input
                                        type="radio"
                                        id="envase"
                                        name="category"
                                        value="envase"
                                        checked={productoMod[2] === "envase"}
                                        onChange={() => (productoMod[2] = "envase")}
                                        onClick={() => (productoMod[2] = "envase")}
                                    />
                                </label>
                                <label className="font-bold">
                                    Molde{" "}
                                    <input
                                        type="radio"
                                        id="molde"
                                        name="category"
                                        value="molde"
                                        checked={productoMod[2] === "molde"}
                                        onChange={() => (productoMod[2] = "molde")}
                                        onClick={() => (productoMod[2] = "molde")}
                                    />
                                </label>
                            </div>

                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    description: <textarea id="description" className="w-full" name="description" defaultValue={productoMod[3]} placeholder="description"></textarea>
                                </label>
                            </div>

                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    price:{" "}
                                    <input
                                        type="text"
                                        id="price"
                                        className="w-full"
                                        name="price"
                                        defaultValue={productoMod[4]}
                                        placeholder="price"
                                        pattern="\d+\.?\d+"
                                        title="Solo numeros, si es decimal separar con '.'."
                                        required
                                    ></input>
                                </label>
                            </div>

                            <input type="submit" className="border bg-red-500 w-[80%] hover:bg-red-600" value={"MODIFICAR"}></input>
                        </fieldset>
                    </form>

                    <form
                        encType="multipart/form-data"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            fetch("http://localhost:3000/aromas/", {
                                method: "POST",
                                body: formData,
                                headers: { "x-access-token": `${token}` },
                            }).catch((error) => {
                                console.error("Error al agregar aroma", error);
                            });
                        }}
                        className="flex flex-col justify-around border mt-[5rem]  p-3  h-full mb-10 w-[90%]  hd:w-1/2"
                    >
                        <fieldset className="flex flex-col just items-center  gap-5">
                            <legend className=" font-bold text-center text-2xl hd:text-4xl ">AGREGAR AROMAS</legend>
                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    name:{" "}
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full"
                                        name="name"
                                        placeholder="name"
                                        pattern="(^[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ,]+(?:[,\s&][A-ZÁÉÍÓÚÜÑa-záéíóúüñ]+)*)"
                                        title="Solo letras, la primera letra de cada palabra mayuscula."
                                        required
                                    ></input>
                                </label>
                            </div>

                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    description: <textarea id="description" className="w-full" name="description" placeholder="description"></textarea>
                                </label>
                            </div>
                            <div className="border w-[80%] text-xs">
                                <label className="font-bold">
                                    Subir image: <input type="file" id="image" name="image" required></input>
                                </label>
                            </div>

                            <input type="submit" className="border bg-red-500 w-[80%] hover:bg-red-600" value="AGREGAR"></input>
                        </fieldset>
                    </form>

                    <table className="w-11/12 p-3 border mb-[3rem] table-fixed border-separate border-slate-900 flex flex-col hd:table  ">
                        <thead className="text-xl">
                            <tr className="bg-blue-300  hidden hd:table-row hd:border">
                                <th className="border border-slate-600 w-10">id</th>
                                <th className="border border-slate-600">name</th>
                                <th className="border border-slate-600">description</th>
                                <th className="border border-slate-600">image</th>
                                <th className="border border-slate-600 w-28 h-full">Modificar</th>
                                <th className="border border-slate-600 w-28">Eliminar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {aromas ? (
                                aromas.map((aroma) => (
                                    <tr key={aroma.id} className="flex flex-col border-b-4 gap-5 border-black hd:table-row">
                                        <td className="border-slate-600 mt-3 before:content-['id:_'] before:font-bold before:text-2xl before: hd:before:content-[''] hd:border ">{aroma.id}</td>
                                        <td className="border-slate-600 mt-3 before:content-['name:_'] before:font-bold before:text-2xl before: hd:before:content-[''] hd:border">{aroma.name}</td>
                                        <td className="border-slate-600 mt-3 before:content-['description:_'] before:font-bold before:text-2xl before: hd:before:content-[''] hd:border">
                                            {aroma.description}
                                        </td>
                                        <td className="border-slate-600 overflow-hidden mt-3 before:content-['image:_'] before:font-bold before:text-2xl before: hd:before:content-[''] hd:border ">
                                            {aroma.image}
                                        </td>
                                        <td
                                            className="border-slate-600  h-full  w-full    text-center border bg-green-400 hover:bg-green-400 hd:bg-transparent"
                                            onClick={() => {
                                                setAromaMod([aroma.id.toString(), aroma.name, aroma.description]);
                                                if(modificarAroma.current){
                                                    modificarAroma.current.scrollIntoView({behavior:"smooth", block:"end"})
                                                    modificarAroma.current.classList.remove("pointer-events-none")
                                                }
                                            }}
                                        >
                                            ✏️
                                        </td>
                                        <td
                                            className="border-slate-600 cursor-pointer mb-3 text-center border bg-red-400 hover:bg-red-400 hd:bg-transparent"
                                            onClick={() => eliminarAroma(aroma.id.toString())}
                                        >
                                            ❌
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <h2>No hay aromas para mostrar</h2>
                            )}
                        </tbody>
                    </table>

                    <form
                        ref={modificarAroma}
                        encType="multipart/form-data"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            fetch(`http://localhost:3000/aromas/${aromaMod[0]}`, {
                                method: "PATCH",
                                body: formData,
                                headers: { "x-access-token": `${token}` },
                            }).catch((error) => {
                                console.error("Error al modificar aroma", error);
                            });
                        }}
                        className="pointer-events-none  flex-col justify-around border mt-[5rem]  p-3  h-full mb-10  hd:w-1/2"
                    >
                        <fieldset className="flex flex-col justify-center items-center  gap-5">
                            <legend className="text-4xl font-bold ">MODIFICAR AROMAS</legend>
                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    id: <input type="text" id="id" name="id" placeholder="id" value={aromaMod[0]} className="w-full" readOnly required></input>
                                </label>
                            </div>
                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    name:{" "}
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="name"
                                        defaultValue={aromaMod[1]}
                                        className="w-full"
                                        pattern="(^[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ,]+(?:[,\s&][A-ZÁÉÍÓÚÜÑa-záéíóúüñ]+)*)"
                                        title="Solo letras, la primera letra de cada palabra mayuscula."
                                        required
                                    ></input>
                                </label>
                            </div>

                            <div className="border w-[80%]">
                                <label className="font-bold">
                                    description: <textarea className="w-full" id="description" name="description" defaultValue={aromaMod[2]} placeholder="description"></textarea>
                                </label>
                            </div>

                            <input type="submit" className="border bg-red-500 w-[80%] hover:bg-red-600" value={"MODIFICAR"}></input>
                        </fieldset>
                    </form>
                </main>
            ) : (
                <main className="flex flex-col w-full min-h-screen justify-center items-center">
                    <div className="flex flex-col justify-around border mt-[5rem]  p-3  h-full mb-10 w-[90%]  hd:w-1/2">
                        <h2>Primero se debe iniciar sesion</h2>
                    </div>
                </main>
            )}
        </main>
    );
}
