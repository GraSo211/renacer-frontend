
"use server";




export const getPaginatedFragrances = async (size:number, page:number) => {

    try {


        const response = await fetch(`http://localhost:3000/api/fragrances/paginated?size=${size}&page=${page}`,{
        });
        if(response.status=== 404){
            return {
                ok: false
            }
        }
        const fragrances = await response.json();
    
        return {
            ok: true,
            fragrances
        };

    } catch (error) {
        console.error(error)
        return {
            ok: false
        }
    }
}