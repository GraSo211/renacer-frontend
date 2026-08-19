import { ReactNode } from "react";
import { clsx } from "clsx";
import { Label } from "./Label";

interface FieldProps {
    label?: string;
    htmlFor?: string;
    required?: boolean;
    error?: string;
    hint?: string;
    className?: string;
    children: ReactNode;
}

export function Field({ label, htmlFor, required, error, hint, className, children }: FieldProps) {
    return (
        <div className={clsx("flex flex-col", className)}>
            {label && (
                <Label htmlFor={htmlFor} required={required}>
                    {label}
                </Label>
            )}
            {children}
            {hint && !error && <p className="mt-1 text-xs text-ink-soft/70">{hint}</p>}
            {error && (
                <p role="alert" className="mt-1 text-sm font-medium text-terracotta-600">
                    {error}
                </p>
            )}
        </div>
    );
}
