import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative mt-auto w-full border-t border-white/10 bg-[#090c0a] text-white">
            {/* Línea decorativa superior */}
            <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>

            <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-6 py-12">
                {/* Marca */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <span className="font-serif text-4xl text-amber-100">Renacer</span>
                    <span className="text-xs text-white/60">Velas y Aromas</span>
                </div>

                {/* Redes sociales */}
                <div className="flex flex-row gap-4">
                    <a
                        href={"https://instagram.com/renacer.velasyaromas"}
                        className="grid h-12 w-12 place-content-center rounded-full border border-cream-200/20 bg-white/5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400 hover:bg-amber-500"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Seguinos en Instagram"
                    >
                        <Image src="/images/instagram.svg" alt="" className="w-6" width={40} height={40} />
                    </a>
                    <a
                        href={"https://wa.me/??changeinfuture"}
                        className="grid h-12 w-12 place-content-center rounded-full border border-cream-200/20 bg-white/5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400 hover:bg-amber-500"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Escribinos por WhatsApp"
                    >
                        <Image src="/images/whatsapp.svg" alt="" className="w-6" width={40} height={40} />
                    </a>
                </div>

                {/* Navegación */}
                <nav aria-label="Navegación del pie de página" className="flex flex-row flex-wrap justify-center gap-x-10 gap-y-3 text-center">
                    <Link className="text-sm font-medium text-white transition-colors hover:text-amber-300" href="/">
                        Inicio
                    </Link>
                    <Link className="text-sm font-medium text-white transition-colors hover:text-amber-300" href="/productos">
                        Productos
                    </Link>
                    <Link className="text-sm font-medium text-white transition-colors hover:text-amber-300" href="/aromas">
                        Aromas
                    </Link>
                    <Link className="text-sm font-medium text-white transition-colors hover:text-amber-300" href="/preguntas-frecuentes">
                        Preguntas frecuentes
                    </Link>
                </nav>

                {/* Separador */}
                <div className="h-px w-full max-w-md bg-cream-200/15"></div>

                {/* Contacto + copyright */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <a
                        href="mailto:renacervelasyaromas@gmail.com"
                        className="text-sm text-white/70 transition-colors hover:text-amber-300"
                    >
                        renacervelasyaromas@gmail.com
                    </a>
                    <p className="text-xs text-white/50">© Copyright RENACER - Velas y Aromas - 2024</p>
                </div>
            </div>
        </footer>
    );
}
