"use server";


export const getAddress = async (userId:string)=>{
    try{
        const response = await fetch(`http://localhost:3000/api/address/user/${userId}`);

        const existentAddress = await response.json();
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