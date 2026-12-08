"use client";

import { FormEvent, useState, useTransition } from "react";
import { createCoupon } from "@/actions/coupons/createCoupon";
import { deleteCoupon, setCouponActive } from "@/actions/coupons/updateCoupon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { useToast } from "@/components/ui/Toast";
import type { Coupon } from "@/types/coupon";

const dateFormat = new Intl.DateTimeFormat("es-AR", { dateStyle: "medium" });

function status(c: Coupon): { label: string; tone: "sage" | "terracotta" | "neutral" } {
    if (!c.active) return { label: "Pausado", tone: "neutral" };
    if (c.expiresAt && new Date(c.expiresAt).getTime() <= Date.now()) return { label: "Vencido", tone: "terracotta" };
    if (c.maxUses !== null && c.usedCount >= c.maxUses) return { label: "Agotado", tone: "terracotta" };
    return { label: "Vigente", tone: "sage" };
}

export function CouponManager({ coupons }: { coupons: Coupon[] }) {
    const toast = useToast();
    const [pending, startTransition] = useTransition();
    const [formKey, setFormKey] = useState(0);

    const onCreate = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const maxUses = String(form.get("maxUses") ?? "").trim();
        const expires = String(form.get("expiresAt") ?? "").trim();
        startTransition(async () => {
            const res = await createCoupon({
                code: String(form.get("code") ?? ""),
                percent: Number(form.get("percent")),
                maxUses: maxUses ? Number(maxUses) : null,
                // El cupón vence al final del día elegido, en la hora local de quien lo carga.
                expiresAt: expires ? new Date(`${expires}T23:59:59`).toISOString() : null,
            });
            if (res.ok) {
                toast("success", "Cupón creado.");
                setFormKey((k) => k + 1);
            } else toast("error", res.message ?? "No se pudo crear el cupón.");
        });
    };

    const toggle = (c: Coupon) =>
        startTransition(async () => {
            const res = await setCouponActive(c.id, !c.active);
            if (!res.ok) toast("error", res.message ?? "No se pudo cambiar el cupón.");
        });

    const remove = (c: Coupon) => {
        if (!confirm(`¿Borrar el cupón ${c.code}? Los pedidos que ya lo usaron no cambian.`)) return;
        startTransition(async () => {
            const res = await deleteCoupon(c.id);
            if (res.ok) toast("success", "Cupón borrado.");
            else toast("error", res.message ?? "No se pudo borrar el cupón.");
        });
    };

    return (
        <div className="flex flex-col gap-6">
            <form
                key={formKey}
                onSubmit={onCreate}
                className="grid grid-cols-1 gap-4 rounded-card border border-cream-200 bg-night-card p-5 shadow-soft sm:grid-cols-2 xl:grid-cols-5 xl:items-end"
            >
                <div>
                    <Label htmlFor="code">Código</Label>
                    <Input id="code" name="code" required minLength={3} maxLength={30} placeholder="VERANO10" autoCapitalize="characters" />
                </div>
                <div>
                    <Label htmlFor="percent">Descuento (%)</Label>
                    <Input id="percent" name="percent" type="number" required min={1} max={90} step={1} placeholder="10" />
                </div>
                <div>
                    <Label htmlFor="maxUses">Usos máximos</Label>
                    <Input id="maxUses" name="maxUses" type="number" min={1} step={1} placeholder="Sin tope" />
                </div>
                <div>
                    <Label htmlFor="expiresAt">Vence el</Label>
                    <Input id="expiresAt" name="expiresAt" type="date" />
                </div>
                <Button type="submit" loading={pending}>Crear cupón</Button>
            </form>

            <div className="overflow-x-auto rounded-card border border-cream-200 bg-night-card p-4 shadow-soft">
                <table className="min-w-full">
                    <thead className="border-b border-cream-200 bg-cream-100">
                        <tr>
                            {["Código", "Descuento", "Usos", "Vence", "Estado", ""].map((h) => (
                                <th key={h} scope="col" className="px-6 py-4 text-left text-sm font-semibold text-ink">
                                    {h || <span className="sr-only">Acciones</span>}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {coupons.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-10 text-center text-sm text-ink-soft">
                                    Todavía no hay cupones.
                                </td>
                            </tr>
                        )}
                        {coupons.map((c) => {
                            const st = status(c);
                            return (
                                <tr key={c.id} className="border-b border-white/5 transition hover:bg-white/[0.03]">
                                    <td className="whitespace-nowrap px-6 py-4 font-mono text-sm font-bold text-ink">{c.code}</td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-ink">{c.percent}%</td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-ink-soft">
                                        {c.usedCount}
                                        {c.maxUses !== null ? ` / ${c.maxUses}` : ""}
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-ink-soft">{c.expiresAt ? dateFormat.format(new Date(c.expiresAt)) : "Sin vencimiento"}</td>
                                    <td className="px-6 py-4">
                                        <Badge tone={st.tone}>{st.label}</Badge>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="sm" disabled={pending} onClick={() => toggle(c)}>
                                                {c.active ? "Pausar" : "Activar"}
                                            </Button>
                                            <Button variant="danger" size="sm" disabled={pending} onClick={() => remove(c)}>
                                                Borrar
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
