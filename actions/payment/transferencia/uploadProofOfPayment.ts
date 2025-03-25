"use server";

export const uploadProofOfPayment =async (formdata:FormData)=>{

    try{

        const res = await fetch(`${process.env.BACKEND_URL}/api/orders/comprobante`,{
            method:"POST",
            body:formdata,
        
        })
        const data = await res.json()
        return data;

    }catch{
        console.log("An error has ocurred.")
        return {"ok":false}
    }


    
}