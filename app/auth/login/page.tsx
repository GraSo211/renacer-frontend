"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Page() {
    const [usuario, setUsuario] = useState<string>("");
    const [contrasena, setContrasena] = useState<string>("");
    const [token, setToken] = useState<string>("");
    const [credencialesIncorrectas, setCredencialesIncorrectas] = useState<boolean>(false);
    const router = useRouter();
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                body: JSON.stringify({ username: usuario, password: contrasena }),
                headers: { "Content-Type": "application/json" },
                credentials: "include",
            });

            const data = await response.json();
            if (data.status === 404 || data.status == "403" || data.status == "401") {
                setCredencialesIncorrectas(!credencialesIncorrectas);
            } else {
                if (data) {
                    console.log(data);
                    setToken(data.jwt);

                    router.push("/");
                }
            }
        } catch (error) {
            console.error("Error al enviar usuario.", error);
        }
    };

    useEffect(() => {
        if (token) {
            localStorage.setItem("token", token);
        }
    }, [token]);
    return (
        <main className="flex flex-col w-full  justify-center items-center">
            <h1 className={`font-bold  text-4xl mt-3 `}>Iniciar Sesion</h1>
            <section className="bg-gray-100 my-3">
                <div className="flex flex-col  items-center justify-center px-6 py-8 mx-auto  lg:py-5">
                    <Link href="/" className="flex items-center mb-6 text-2xl font-semibold text-gray-900 ">
                        Renacer
                    </Link>
                    <div className="w-full bg-white rounded-lg shadow  md:mt-0 sm:max-w-md xl:p-0 ">
                        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl ">Sign in to your account</h1>
                            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-900 ">Your Username</label>
                                    <input
                                        type="text"
                                        name="usuario"
                                        id="usuario"
                                        onChange={(e) => {
                                            setUsuario(e.target.value.toString());
                                        }}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 "
                                        placeholder="Username"
                                        required={true}
                                    />
                                </div>
                                <div>
                                    <label className="block mb-2 text-sm font-medium text-gray-900  ">Password</label>
                                    <input
                                        type="password"
                                        name="contrasena"
                                        id="contrasena"
                                        onChange={(e) => {
                                            setContrasena(e.target.value.toString());
                                        }}
                                        placeholder="••••••••"
                                        className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 "
                                        required={true}
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-start">
                                        <div className="flex items-center h-5">
                                            <input
                                                id="remember"
                                                aria-describedby="remember"
                                                type="checkbox"
                                                className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 "
                                                required={false}
                                            />
                                        </div>
                                        <div className="ml-3 text-sm">
                                            <label className="text-gray-500 ">Remember me</label>
                                        </div>
                                    </div>
                                    <Link href="/" className="text-sm font-medium text-primary-600 hover:underline ">
                                        Forgot password?
                                    </Link>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full text-white  bg-blue-500 hover:bg-blue-700 focus:ring-4 focus:outline-none   font-medium rounded-lg text-sm px-5 py-2.5 text-center "
                                >
                                    Sign in
                                </button>
                                <p className="text-sm font-light text-gray-500 ">
                                    Don’t have an account yet?{" "}
                                    <Link href="auth/signup" className="font-medium text-primary-600 hover:underline ">
                                        Sign up
                                    </Link>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <div className={`${credencialesIncorrectas ? "flex" : "hidden"}  absolute  backdrop-blur-sm  bg-black opacity-50 flex-col justify-center items-center h-screen w-full `}>
                <div className="flex flex-col w-1/4 border justify-center gap-10 h-96 p-3 items-center border-white">
                    <p className="text-white">Credenciales Incorrectas</p>
                    <button
                        className="text-white bg-blue-400 w-1/4 rounded"
                        onClick={() => {
                            setCredencialesIncorrectas(!credencialesIncorrectas);
                        }}
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </main>
    );
}
