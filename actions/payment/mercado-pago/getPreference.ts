"use server";


export const getPreference = async ()=>{
    const res = await fetch("http://localhost:3000/api/payment/mp/preference",{
        method:"POST",


    });
 
    const data = await res.json();
    console.log(data)
    return data.preferenceId;
}