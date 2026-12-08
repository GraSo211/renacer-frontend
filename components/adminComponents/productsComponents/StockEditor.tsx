"use client";

import { useState, useTransition } from "react";
import { updateProductStock } from "@/actions/products/updateProductStock";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export function StockEditor({ productId, stock, name }: { productId: string; stock: number; name: string }) {
    const toast = useToast();
    const [value, setValue] = useState(String(stock));
    const [saved, setSaved] = useState(stock);
    const [pending, startTransition] = useTransition();

    const save = () => {
        const next = Number(value);
        if (value.trim() === "" || next === saved) return setValue(String(saved));
        startTransition(async () => {
            const res = await updateProductStock(productId, next);
            if (res.ok) {
                setSaved(next);
                toast("success", `Stock de «${name}» actualizado.`);
            } else {
                setValue(String(saved));
                toast("error", res.message ?? "No se pudo actualizar el stock.");
            }
        });
    };

    return (
        <Input
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={value}
            disabled={pending}
            aria-label={`Stock de ${name}`}
            className="w-24 !px-3 !py-2 text-sm"
            onChange={(e) => setValue(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
                if (e.key === "Escape") setValue(String(saved));
            }}
        />
    );
}
