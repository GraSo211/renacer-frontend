"use server";

export const deleteUserAddress = async (userId: string) => {
    const res = await fetch(`http://localhost:3000/api/address/user/${userId}`, {
        method: "DELETE",
    });
    return {
        ok: res.status,
    };
};
