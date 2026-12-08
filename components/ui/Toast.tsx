"use client";

import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import { clsx } from "clsx";

type ToastTone = "success" | "error";

interface ToastItem {
    id: number;
    tone: ToastTone;
    message: string;
}

interface ToastContextValue {
    toast: (tone: ToastTone, message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let nextId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<ToastItem[]>([]);

    const toast = useCallback((tone: ToastTone, message: string) => {
        const id = nextId++;
        setItems((prev) => [...prev, { id, tone, message }]);
        setTimeout(() => setItems((prev) => prev.filter((item) => item.id !== id)), 4000);
    }, []);

    return (
        <ToastContext.Provider value={{ toast }}>
            {children}
            <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2" role="status" aria-live="polite">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className={clsx(
                            "pointer-events-auto rounded-xl border px-4 py-3 text-sm font-semibold shadow-lift",
                            item.tone === "success"
                                ? "border-sage-300 bg-sage-100 text-sage-700"
                                : "border-terracotta-300 bg-terracotta-100 text-[color:var(--badge-terracotta-text)]"
                        )}
                    >
                        {item.message}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error("useToast debe usarse dentro de <ToastProvider>");
    return ctx.toast;
}
