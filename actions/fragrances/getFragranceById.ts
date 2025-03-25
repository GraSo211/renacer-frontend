export const getFragranceById = async (id: number) => {
    try {
        const response = await fetch(`${process.env.BACKEND_URL}/api/fragrances/id/${id}`);

        

        const fragrance = await response.json();
        if(response.status === 404){
            return {
                ok: false
            }
        }

        return{
            ok: true,
            fragrance
        }

    } catch (e) {
        console.log(e);
        return {
            ok: false
        }
    }
};
