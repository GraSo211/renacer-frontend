
"use server";


export const getPaginatedUsers = async (size:number, page:number) => {
    try {
        const response = await fetch(`http://localhost:3000/api/users/paginated?size=${size}&page=${page}`);
        console.log(response)
        const users = await response.json();

        return {
            ok: true,
            users
        };

    } catch (error) {
        console.error(error)
        return {
            ok: false
        }
    }
}