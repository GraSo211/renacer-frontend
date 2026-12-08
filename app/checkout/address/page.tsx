

import { auth } from "@/auth.config";
import AddressForm from "../../../components/addressComponents/AdressForm";
import { getAddress } from "@/actions/address/getAddress";
import { redirect } from "next/navigation";

export default async function page() {

    const session =  await auth();

    if(!session?.user){
        redirect("/auth/login")
    }

    const userAddress = await getAddress();


    return (
        <main className="flex justify-center px-6 pb-16 sm:px-10">


            <AddressForm userStoredAdress={userAddress.data} ></AddressForm>
        </main>
    );
}
