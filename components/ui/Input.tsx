import { InputHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ invalid, className, ...props }, ref) {
    return (
        <input
            ref={ref}
            className={clsx(
                "w-full rounded-full border bg-cream-50 px-4 py-3 text-ink placeholder:text-ink-soft/60 transition-colors",
                invalid ? "border-terracotta-500" : "border-cream-300 focus:border-amber-400",
                "focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2",
                className
            )}
            {...props}
        />
    );
});
