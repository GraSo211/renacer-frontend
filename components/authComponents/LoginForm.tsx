"use client";

import Link from "next/link";
import React, { useActionState, useEffect } from "react";

import { IoInformationCircleOutline } from "react-icons/io5";
import { authenticate } from "@/actions/auth/login";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";

export default function LoginForm() {
    const [state, formAction, isPending] = useActionState(authenticate, undefined);

    useEffect(() => {
        if (state === "success") {
            window.location.replace("/");
        }
    }, [state]);

    return (
        <form className="space-y-4" action={formAction}>
            <div>
                <Label htmlFor="username" required>
                    Email
                </Label>
                <Input type="email" name="username" id="username" placeholder="email@gmail.com" required />
            </div>
            <div>
                <Label htmlFor="password" required>
                    Contraseña
                </Label>
                <Input type="password" name="password" id="password" placeholder="••••••••" required />
            </div>
            {state === "CredentialsSignin" && (
                <div role="alert" aria-live="assertive" className="flex gap-2 items-center text-terracotta-600">
                    <IoInformationCircleOutline size={20} aria-hidden="true" />
                    <p className="font-medium">Credenciales Incorrectas</p>
                </div>
            )}
            <Button type="submit" disabled={isPending} loading={isPending} className="w-full">
                {isPending ? "Ingresando..." : "Iniciar Sesión"}
            </Button>
            <div className="w-full text-center">
                <Link href="/auth/recover" className="text-sm font-medium text-amber-300 hover:text-amber-200 hover:underline">
                    ¿Olvidaste tu contraseña?
                </Link>
            </div>
            <div className="flex items-center gap-2 w-full">
                <div className="flex-grow h-[1px] bg-cream-300"></div>
                <p className="text-ink-soft">o</p>
                <div className="flex-grow h-[1px] bg-cream-300"></div>
            </div>
            <p className="text-md font-light text-ink-soft text-center">
                ¿No tienes cuenta?{" "}
                <Link href="/auth/signup" className="font-medium text-amber-300 hover:text-amber-200 hover:underline">
                    Regístrate
                </Link>
            </p>
        </form>
    );
}
