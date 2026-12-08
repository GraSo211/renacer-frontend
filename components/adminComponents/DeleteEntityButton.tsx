"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

interface Props {
    label: string;
    confirmMessage: string;
    successMessage: string;
    redirectTo: string;
    action: () => Promise<{ ok: boolean; message?: string }>;
}

export function DeleteEntityButton({ label, confirmMessage, successMessage, redirectTo, action }: Props) {
    const router = useRouter();
    const toast = useToast();
    const [pending, startTransition] = useTransition();

    const onClick = () => {
        if (!confirm(confirmMessage)) return;
        startTransition(async () => {
            const res = await action();
            if (res.ok) {
                toast("success", successMessage);
                router.push(redirectTo);
            } else {
                toast("error", res.message ?? "No se pudo borrar.");
            }
        });
    };

    return (
        <Button type="button" variant="danger" size="sm" loading={pending} onClick={onClick}>
            {label}
        </Button>
    );
}
