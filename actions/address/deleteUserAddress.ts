"use server";

export const deleteUserAddress = async (userId: string) => {
    const res = await fetch(`${process.env.BACKEND_URL}/api/address/user/${userId}`, {
        method: "DELETE",
    });
    return {
        ok: res.status,
    };
};
