"use client";
import { changeUserRole } from "@/actions/user/changeUserRole";
import React from "react";
import { Select } from "@/components/ui/Select";
import { setUserActive } from "@/actions/user/setUserActive";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

interface Props {
    users: User[];
}

interface User {
    id: string;
    username: string;
    email: string;
    role: string;
    active?: boolean;
}

export const UsersTable = ({ users }: Props) => {
    const toast = useToast();
    const onRoleChange = async (user: User, role: "ADMIN" | "USER") => {
        const res = await changeUserRole(user.id, role);
        if (res.ok) toast("success", `Rol de ${user.username} actualizado.`);
        else toast("error", res.message ?? "No se pudo cambiar el rol.");
    };
    const onActiveChange = async (user: User) => {
        const next = user.active === false;
        if (!next && !confirm(`¿Desactivar la cuenta de ${user.username}? No va a poder iniciar sesión.`)) return;
        const res = await setUserActive(user.id, next);
        if (res.ok) toast("success", next ? `Cuenta de ${user.username} activada.` : `Cuenta de ${user.username} desactivada.`);
        else toast("error", res.message ?? "No se pudo cambiar el estado de la cuenta.");
    };
    return (
        <div className="w-full overflow-x-auto rounded-card bg-night-card p-4 shadow-soft border border-cream-200">
            <table className="min-w-full">
                <thead className="bg-cream-100 border-b border-cream-200">
                    <tr>
                        <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Email</th>
                        <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Username</th>
                        <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Rol</th>
                        <th scope="col" className="text-sm font-semibold text-ink px-6 py-4 text-left">Cuenta</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} className="border-b border-white/5 transition duration-300 ease-in-out hover:bg-white/[0.03]">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-ink">{user.email}</td>
                            <td className="text-sm text-ink-soft px-6 py-4 whitespace-nowrap">{user.username}</td>
                            <td className="text-sm text-ink-soft px-6 py-4">
                                <Select
                                    value={user.role}
                                    onChange={(e) => onRoleChange(user, e.target.value as "ADMIN" | "USER")}
                                    aria-label={`Rol de ${user.username}`}
                                    className="w-44"
                                >
                                    <option value="USER">Usuario</option>
                                    <option value="ADMIN">Administrador</option>
                                </Select>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <Badge tone={user.active === false ? "terracotta" : "sage"}>{user.active === false ? "Desactivada" : "Activa"}</Badge>
                                    <Button variant="ghost" size="sm" onClick={() => onActiveChange(user)}>
                                        {user.active === false ? "Activar" : "Desactivar"}
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
