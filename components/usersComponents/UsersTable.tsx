"use client";
import React from "react";

interface Props {
    users: User[];
}

interface User {
    id: string;
    username: string;
    email: string;
    role: string;

}

export const UsersTable = ({users}:Props) => {
    return (
        <table className="min-w-full  ">
            <thead className="bg-gray-200 border-b">
                <tr>
                    <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                        Email
                    </th>
                    <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                        Nombre completo
                    </th>
                    <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                        Rol
                    </th>
                    <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                        Actualizar Rol
                    </th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id} className="bg-white border-b transition duration-300 ease-in-out hover:bg-gray-100">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.email}</td>
                        <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">{user.username}</td>
                        <td className="text-sm text-gray-900 font-light px-6 ">
                            <select className="text-sm text-gray-900" value={user.role} onChange={e=> console.log(e.target.value)}>
                                <option value="USER">Usuario</option>
                                <option value="ADMIN">Administrador</option>
                            </select>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};
