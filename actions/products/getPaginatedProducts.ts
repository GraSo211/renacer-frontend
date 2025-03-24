
"use server";




export const getPaginatedProducts = async (size:number, page:number) => {

    try {


        const response = await fetch(`http://localhost:3000/api/products/paginated?size=${size}&page=${page}`,{
        });
        if(response.status=== 404){
            return {
                ok: false
            }
        }
        const products = await response.json();
        console.log(products)
        return {
            ok: true,
            products
        };

    } catch (error) {
        console.error(error)
        return {
            ok: false
        }
    }
}