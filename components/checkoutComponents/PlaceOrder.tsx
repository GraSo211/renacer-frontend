"use client";
import { useCart } from "@/services/stores/cart";
import React, { useEffect, useState } from "react";
import { useAddressStore } from "../../services/stores/address";
import { useShallow } from "zustand/shallow";
import { provincias } from "@/data/provincias-data";
import { placeOrder } from "@/actions/order/placeOrder";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { OrderTotals } from "@/components/orderComponents/OrderTotals";
import Link from "next/link";
import { validateCoupon } from "@/actions/coupons/validateCoupon";
import { discountedUnitPrice } from "@/lib/coupon";
import { Input } from "@/components/ui/Input";
import type { CouponValidation } from "@/types/coupon";

export default function PlaceOrder() {
    const [loaded, setLoaded] = useState<boolean>(false);
    const [error, setError] = useState("");
    const address = useAddressStore((state) => state.address);
    const clearCart = useCart((state) => state.clearCart);
    const syncPrices = useCart((state) => state.syncPrices);
    const router = useRouter();

    const info = useCart(useShallow((state) => state.getOrderInformation()));
    const { cantProds } = info;

    const [couponInput, setCouponInput] = useState("");
    const [coupon, setCoupon] = useState<CouponValidation | null>(null);
    const [couponError, setCouponError] = useState("");
    const [checkingCoupon, setCheckingCoupon] = useState(false);

    const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);

    const cart = useCart((state) => state.cart);

    // Con cupón, cada precio unitario baja antes de sumar, igual que en el backend.
    const percent = coupon?.percent ?? 0;
    const subTotal = percent > 0 ? cart.reduce((sum, p) => sum + discountedUnitPrice(p.price, percent) * p.quantity, 0) : info.subTotal;
    const taxes = percent > 0 ? subTotal * 0.15 : info.taxes;
    const total = subTotal + taxes;

    const onApplyCoupon = async () => {
        setCheckingCoupon(true);
        setCouponError("");
        const res = await validateCoupon(couponInput);
        setCheckingCoupon(false);
        if (res.ok) setCoupon(res.coupon);
        else {
            setCoupon(null);
            setCouponError(res.message);
        }
    };

    const onPlaceOrder = async () => {
        setIsPlacingOrder(true);
        setError("");

        const productsToOrder = cart.map((product) => ({
            productId: product.id,
            quantity: product.quantity,
            color: product.color,
            aroma: product.fragrance,
            price: product.price,
        }));

        const res = await placeOrder(productsToOrder, address, coupon?.code);
        if (!res.ok) {
            // Si cambió algún precio, el carrito se actualiza para que el resumen muestre lo que se va a cobrar.
            if (res.prices) syncPrices(res.prices);
            setIsPlacingOrder(false);
            setError(res.message ?? "No se pudo crear el pedido.");
            return;
        }

        clearCart();
        router.replace(`/pedidos/${res.dataOrder.id}`);
    };

    useEffect(() => {
        setLoaded(true);
    }, []);

    if (!loaded)
        return (
            <section className="grid h-fit place-content-center rounded-card border border-cream-200 bg-night-card p-10" role="status">
                <Spinner className="text-amber-500" />
                <span className="sr-only">Cargando pedido</span>
            </section>
        );

    const provincia = provincias.find((p) => p.id === address.provincia)?.nombre ?? address.provincia;

    return (
        <section className="h-fit rounded-card border border-cream-200 bg-night-card p-6 md:sticky md:top-28">
            <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl text-ink">Entrega</h2>
                <Link href="/checkout/address" className="text-sm text-amber-300 underline-offset-4 hover:underline">
                    Cambiar
                </Link>
            </div>
            <address className="mt-3 text-sm not-italic leading-6 text-ink-soft">
                <span className="block text-ink">
                    {address.nombre} {address.apellido}
                </span>
                {address.direccion}
                <br />
                {address.codigoPostal} {address.ciudad}, {provincia}
                <br />
                {address.telefono}
            </address>

            <div className="my-6 h-px bg-cream-200" />

            <h2 className="mb-5 font-serif text-2xl text-ink">Resumen</h2>
            <div className="mb-5">
                <label htmlFor="coupon" className="mb-1.5 block text-sm font-semibold text-ink">
                    ¿Tenés un cupón?
                </label>
                {coupon ? (
                    <p className="flex items-center justify-between gap-3 rounded-xl bg-sage-100 px-4 py-3 text-sm font-semibold text-sage-700">
                        <span>
                            {coupon.code}: {coupon.percent}% de descuento
                        </span>
                        <button
                            type="button"
                            className="underline underline-offset-4"
                            onClick={() => {
                                setCoupon(null);
                                setCouponInput("");
                            }}
                        >
                            Quitar
                        </button>
                    </p>
                ) : (
                    <div className="flex gap-2">
                        <Input
                            id="coupon"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    onApplyCoupon();
                                }
                            }}
                            placeholder="Código"
                            autoCapitalize="characters"
                            aria-describedby={couponError ? "coupon-error" : undefined}
                            invalid={!!couponError}
                        />
                        <Button type="button" variant="outline" onClick={onApplyCoupon} loading={checkingCoupon} disabled={!couponInput.trim()}>
                            Aplicar
                        </Button>
                    </div>
                )}
                {couponError && (
                    <p id="coupon-error" role="alert" className="mt-2 text-sm font-medium text-terracotta-400">
                        {couponError}
                    </p>
                )}
            </div>

            <OrderTotals count={cantProds} subTotal={subTotal} tax={taxes} total={total} couponCode={coupon?.code} discountPercent={coupon?.percent} />

            <p className="mt-6 text-xs leading-5 text-ink-soft">
                Al generar el pedido aceptás nuestros <span className="underline">términos y condiciones</span> y nuestra{" "}
                <span className="underline">política de privacidad</span>.
            </p>

            {error && (
                <p role="alert" className="mt-3 text-sm font-medium text-terracotta-400">
                    {error}
                </p>
            )}

            <Button type="button" onClick={onPlaceOrder} disabled={isPlacingOrder} loading={isPlacingOrder} size="lg" className="mt-4 w-full">
                {isPlacingOrder ? "Generando pedido…" : "Generar pedido"}
            </Button>
        </section>
    );
}
