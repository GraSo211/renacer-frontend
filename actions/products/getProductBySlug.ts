export const getProductBySlug = async (slug: string) => {
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/products/slug/${slug}`);

        

        const product = await response.json();
        if(response.status === 404){
            return {
                ok: false
            }
        }

        return{
            ok: true,
            product
        }
       
    } catch (e) {
        console.log(e);
        return {
            ok: false
        }
    }
};
