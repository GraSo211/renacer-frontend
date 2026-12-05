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
                "w-full cursor-pointer rounded-full border bg-cream-50 px-4 py-3 text-ink transition-colors",
                invalid ? "border-terracotta-500" : "border-cream-300 focus:border-amber-400",
                "focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-2",
                className
            )}
            {...props}
        >
            {children}
        </select>
    );
});
