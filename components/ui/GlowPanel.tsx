import { ReactNode } from "react";
import { clsx } from "clsx";

interface GlowPanelProps {
    children: ReactNode;
    className?: string;
}

/** Sección centrada sobre fondo oscuro con el halo cálido de la vela del hero. */
export function GlowPanel({ children, className }: GlowPanelProps) {
    return (
        <section className={clsx("relative isolate flex flex-1 items-center justify-center overflow-hidden px-6 py-16", className)}>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/3 -z-10 aspect-square w-[min(110vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_176_84/.16),rgb(255_150_60/.06)_45%,transparent)]"
            />
            {children}
        </section>
    );
}
