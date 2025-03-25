
"use server";




export const getProductsByCategory = async (category:string,size:number, page:number) => {

    try {


        const response = await fetch(`${process.env.BACKEND_URL}/api/products/category/${category.toUpperCase()}?size=${size}&page=${page}`,{
        });
        if(response.status=== 404){
            return {
                ok: false
            }
        }
        const products = await response.json();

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