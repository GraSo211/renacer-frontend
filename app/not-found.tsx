import Link from "next/link";
import { GlowPanel } from "@/components/ui/GlowPanel";

export default function notFound() {
    return (
        <main className="flex flex-col">
            <GlowPanel>
                <div className="flex flex-col items-center text-center">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-amber-300">Página no encontrada</span>
                    <h1 className="mt-2 font-serif text-8xl leading-none text-ink sm:text-9xl">404</h1>
                    <span className="mt-4 block h-px w-12 bg-amber-400" aria-hidden="true"></span>
                    <p className="mt-5 max-w-sm text-ink-soft">Esta llama se apagó. La página que buscás no existe o fue movida.</p>
                    <Link
                        href="/"
                        className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[color:var(--button-outline-border)] px-6 py-3 font-medium text-[color:var(--button-outline-text)] transition-colors hover:border-[color:var(--button-outline-hover)] hover:bg-[color:var(--button-outline-hover)] hover:text-[color:var(--button-outline-hover-text)]"
                    >
                        Volver al inicio
                    </Link>
                </div>
            </GlowPanel>
        </main>
    );
}
