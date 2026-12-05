import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function PromoBanner() {
    return (
        <section className="w-full px-4 py-16">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 overflow-hidden rounded-card border border-amber-300/20 bg-[radial-gradient(ellipse_at_top_right,rgba(233,180,76,.15),transparent_52%),linear-gradient(135deg,#18231a,#100c09)] px-8 py-12 text-center shadow-lift md:flex-row md:text-left">
                <div className="max-w-xl">
                    <span className="text-xs font-medium text-amber-300">Ofertas especiales</span>
                    <h2 className="mt-2 font-serif text-3xl text-white 2xl:text-4xl">Aromas que enamoran, precios que sorprenden</h2>
                    <p className="mt-3 text-white/75">
                        Descubrí nuestras velas en oferta y llevá calidez a tu hogar con descuentos imperdibles.
                    </p>
                    <div className="mt-6">
                        <Link href="/productos?sort=price_asc">
                            <Button variant="outline" className="border-white bg-white/10 text-white hover:bg-white/20">
                                Ver ofertas
                            </Button>
                        </Link>
                    </div>
                </div>

                    <div className="grid shrink-0 place-content-center rounded-full border border-amber-300/30 bg-white/5 p-8 text-center backdrop-blur-sm">
                    <span className="font-serif text-6xl text-amber-200">-15%</span>
                    <span className="mt-1 text-sm font-medium text-white/75">en seleccionados</span>
                </div>
            </div>
        </section>
    );
}
