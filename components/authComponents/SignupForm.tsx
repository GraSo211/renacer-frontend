"use client";

import Link from "next/link";
import React from "react";

import { SubmitHandler, useForm } from "react-hook-form";
import { signUp } from "@/actions/auth/signUp";
import { login } from "@/actions/auth/login";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";

interface SignForm {
    username: string;
    email: string;
    password: string;
}

export default function LoginForm() {
    const onSubmit: SubmitHandler<SignForm> = async (data) => {
        const { username, email, password } = data;
        const signForm: SignForm = {
            username: username,
            email: email,
            password: password,
        };
        const res = await signUp(signForm);

        if (!res.status) {
            return;
        }

        await login(email.toLowerCase(), password).finally(() => window.location.replace("/"));
    };

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignForm>();

    return (
        <form className="space-y-4 md:space-y-3" onSubmit={handleSubmit(onSubmit)}>
            <div aria-live="polite">
                {errors.username?.type && <span className="text-terracotta-600">*{errors.username?.message} </span>}
                {errors.email?.type && <span className="text-terracotta-600">*{errors.email?.message}</span>}
                {errors.password?.type && <span className="text-terracotta-600">*{errors.password?.message}</span>}
            </div>

            <div>
                <Label htmlFor="username" required>
                    Usuario
                </Label>
                <Input
                    type="text"
                    id="username"
                    autoFocus
                    invalid={!!errors.username}
                    placeholder="Usuario"
                    {...register("username", { required: "El nombre de usuario es obligatorio." })}
                />
            </div>

            <div>
                <Label htmlFor="email" required>
                    Email
                </Label>
                <Input
                    type="text"
                    id="email"
                    invalid={!!errors.email}
                    placeholder="Email@gmail.com"
                    {...register("email", { required: "El email es obligatorio.", pattern: { value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/i, message: "El email debe estar en un formato correcto." } })}
                />
            </div>

            <div>
                <Label htmlFor="password" required>
                    Contraseña
                </Label>
                <Input
                    type="password"
                    id="password"
                    placeholder="••••••••"
                    invalid={!!errors.password}
                    {...register("password", { required: "La contraseña es obligatoria." })}
                />
            </div>

            <Button type="submit" className="w-full">
                Crear Usuario
            </Button>

            <span className="w-full flex justify-center items-center gap-2">
                <div className="w-full h-[1px] bg-cream-300"></div>
                <p className="text-ink-soft">o</p>
                <div className="w-full h-[1px] bg-cream-300"></div>
            </span>

            <span className="text-md font-light text-ink-soft flex justify-center">
                ¿Ya tienes cuenta?{" "}
                <Link href="/auth/login" className="font-medium text-amber-700 hover:underline hover:text-amber-800">
                    Inicia Sesión
                </Link>
            </span>
        </form>
    );
}
