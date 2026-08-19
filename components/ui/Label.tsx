import { LabelHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
    required?: boolean;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(function Label({ required, className, children, ...props }, ref) {
    return (
        <label ref={ref} className={clsx("mb-1.5 block text-sm font-semibold text-ink", className)} {...props}>
            {children}
            {required && <span className="ml-0.5 text-terracotta-500">*</span>}
        </label>
    );
});
