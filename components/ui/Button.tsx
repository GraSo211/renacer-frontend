import { ButtonHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";
import { Spinner } from "./Spinner";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
}

const base =
    "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-colors duration-200 select-none disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2 min-h-[44px]";

const variants: Record<Variant, string> = {
    primary: "bg-amber-400 text-[color:var(--button-on-amber)] hover:bg-amber-300 shadow-soft",
    secondary: "bg-terracotta-600 text-[color:var(--button-on-terracotta)] hover:bg-terracotta-500 shadow-soft",
    outline: "border border-[color:var(--button-outline-border)] text-[color:var(--button-outline-text)] hover:border-[color:var(--button-outline-hover)] hover:bg-[color:var(--button-outline-hover)] hover:text-[color:var(--button-outline-hover-text)]",
    ghost: "text-ink-soft hover:bg-cream-200",
    danger: "bg-terracotta-600 text-[color:var(--button-on-terracotta)] hover:bg-terracotta-700",
};

const sizes: Record<Size, string> = {
    sm: "text-sm px-4 py-2",
    md: "text-base px-6 py-3",
    lg: "text-lg px-8 py-3.5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
    { variant = "primary", size = "md", loading = false, className, children, disabled, ...props },
    ref
) {
    return (
        <button
            ref={ref}
            className={clsx(base, variants[variant], sizes[size], className)}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <Spinner className="h-5 w-5" />}
            {children}
        </button>
    );
});
