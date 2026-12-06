"use client";

import { useWatch, type Control, type FieldErrors, type UseFormRegister } from "react-hook-form";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { formatPrice } from "@/services/formatPrice";
import { formatShortDate } from "@/lib/productPromo";
import type { Product } from "@/types/product";
import type { ProductFormValues } from "./productFormTypes";

interface Props {
    product?: Product;
    control: Control<ProductFormValues>;
    register: UseFormRegister<ProductFormValues>;
    errors: FieldErrors<ProductFormValues>;
}

/** Estado de la oferta guardada, tal como la calcula el backend. */
function savedSaleStatus(product?: Product): string | null {
    if (!product) return null;
    switch (product.saleStatus) {
        case "ACTIVE":
            return product.saleEndsAt ? `Activa hasta el ${formatShortDate(product.saleEndsAt)}` : "Activa, sin vencimiento";
        case "SCHEDULED":
            return product.saleStartsAt ? `Programada desde el ${formatShortDate(product.saleStartsAt)}` : "Programada";
        case "EXPIRED":
            return product.saleEndsAt ? `Vencida el ${formatShortDate(product.saleEndsAt)}` : "Vencida";
        default:
            return null;
    }
}

export function SaleFields({ product, control, register, errors }: Props) {
    const [enabled, price, salePrice] = useWatch({ control, name: ["onSaleEnabled", "price", "salePrice"] });
    const priceNum = Number(price);
    const saleNum = Number(salePrice);
    const validPreview = enabled && priceNum > 0 && saleNum > 0 && saleNum < priceNum;
    const status = savedSaleStatus(product);

    return (
        <>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-cream-300 bg-cream-50 px-4 py-3">
                <input type="checkbox" role="switch" className="h-5 w-5 accent-terracotta-500" {...register("onSaleEnabled")} />
                <span className="font-semibold text-ink">Poner en oferta</span>
                {status && <span className="ml-auto text-sm text-ink-soft/80">{status}</span>}
            </label>

            {enabled && (
                <div className="flex flex-col gap-4">
                    <Field
                        label="Precio de oferta"
                        htmlFor="salePrice"
                        required
                        error={errors.salePrice?.message}
                        hint="Es el precio que se cobra mientras la oferta está vigente."
                    >
                        <Input
                            id="salePrice"
                            type="number"
                            step="0.01"
                            min="0"
                            invalid={!!errors.salePrice}
                            aria-invalid={!!errors.salePrice}
                            {...register("salePrice", {
                                validate: (value, values) => {
                                    if (!values.onSaleEnabled) return true;
                                    const sale = Number(value);
                                    if (!value || !(sale > 0)) return "Ingresá el precio de oferta";
                                    if (sale >= Number(values.price)) return `Tiene que ser menor al precio (${formatPrice(Number(values.price))})`;
                                    return true;
                                },
                            })}
                        />
                    </Field>

                    {validPreview && (
                        <p className="text-sm text-ink" aria-live="polite">
                            <span className="font-semibold text-terracotta-600">-{Math.round((1 - saleNum / priceNum) * 100)}%</span>
                            {" · "}se ve {formatPrice(saleNum)} en vez de {formatPrice(priceNum)}
                        </p>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field label="Empieza" htmlFor="saleStartsAt" hint="Vacío: empieza al guardar.">
                            <Input id="saleStartsAt" type="datetime-local" {...register("saleStartsAt")} />
                        </Field>
                        <Field label="Termina" htmlFor="saleEndsAt" hint="Vacío: no vence." error={errors.saleEndsAt?.message}>
                            <Input
                                id="saleEndsAt"
                                type="datetime-local"
                                invalid={!!errors.saleEndsAt}
                                aria-invalid={!!errors.saleEndsAt}
                                {...register("saleEndsAt", {
                                    deps: ["saleStartsAt"],
                                    validate: (value, values) =>
                                        !values.onSaleEnabled || !value || !values.saleStartsAt || value > values.saleStartsAt
                                            ? true
                                            : "Tiene que ser posterior al inicio",
                                })}
                            />
                        </Field>
                    </div>
                    <p className="text-xs text-ink-soft/70">Horarios en hora de Argentina.</p>
                </div>
            )}
        </>
    );
}
