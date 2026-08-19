import { SelectHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    invalid?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ invalid, className, children, ...props }, ref) {
    return (
        <select
            ref={ref}
            className={clsx(
                "w-full cursor-pointer rounded-lg border bg-cream-50 px-4 py-3 text-ink transition-colors",
                invalid ? "border-terracotta-500" : "border-cream-300 focus:border-amber-400",
                "focus-visible:outline-3 focus-visible:outline-amber-400 focus-visible:outline-offset-0",
                className
            )}
            {...props}
        >
            {children}
        </select>
    );
});
