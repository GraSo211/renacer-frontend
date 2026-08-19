"use client";
import { clsx } from "clsx";
import { IoAdd, IoRemove } from "react-icons/io5";

interface QuantityStepperProps {
    quantity: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    label?: string;
    className?: string;
}

export function QuantityStepper({ quantity, onChange, min = 1, max = 99, label = "Cantidad", className }: QuantityStepperProps) {
    const decrement = () => {
        if (quantity > min) onChange(quantity - 1);
    };

    const increment = () => {
        if (quantity < max) onChange(quantity + 1);
    };

    return (
        <div className={clsx("inline-flex items-center gap-1", className)}>
            <button
                type="button"
                onClick={decrement}
                disabled={quantity <= min}
                aria-label={`Disminuir ${label.toLowerCase()}`}
                className="grid h-11 w-11 place-content-center rounded-full border border-cream-300 bg-cream-50 text-ink transition-colors hover:bg-cream-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <IoRemove size={18} />
            </button>

            <span
                aria-live="polite"
                className="grid h-11 min-w-[3rem] place-content-center rounded-full border border-cream-300 bg-cream-50 px-2 text-center font-semibold text-ink"
            >
                {quantity}
            </span>

            <button
                type="button"
                onClick={increment}
                disabled={quantity >= max}
                aria-label={`Aumentar ${label.toLowerCase()}`}
                className="grid h-11 w-11 place-content-center rounded-full border border-cream-300 bg-cream-50 text-ink transition-colors hover:bg-cream-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <IoAdd size={18} />
            </button>
        </div>
    );
}
