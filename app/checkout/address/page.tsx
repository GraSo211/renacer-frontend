

import { auth } from "@/auth.config";
import AddressForm from "../../../components/addressComponents/AdressForm";
import { getAddress } from "@/actions/address/getAddress";

export default async function page() {

    const session =  await auth();

    if(!session?.user){
        return(<h3 className="text-red-500 text-5xl">Error 500 - No hay sesion de usuario.</h3>)
    }

    const userAddress = await getAddress(session.user.id);


    return (
        <main className="flex flex-col sm:justify-center sm:items-center my-3 px-10 sm:px-0">


            <AddressForm userStoredAdress={userAddress.data} ></AddressForm>
        </main>
    );
}
