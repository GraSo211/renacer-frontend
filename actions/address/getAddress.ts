"use server";


export const getAddress = async (userId:string)=>{
    try{
        const response = await fetch(`${process.env.BACKEND_URL}/api/address/user/${userId}`);

        const existentAddress = await response.json();
        if(existentAddress.status==404)return{ok:false}

        return {
            ok:true,
            data: existentAddress};

    }
    catch(error){
        console.error(error)
        return{
            ok:false
        }
    }
}