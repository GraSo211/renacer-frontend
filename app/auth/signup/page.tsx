import SignupForm from "@/components/authComponents/SignupForm";

export default async function Page() {



    return (
        <main className="flex flex-col w-full   ">
            <section className="bg-gray-100 w-full h-full flex justify-center ">
                <div className="flex flex-col px-6  justify-center my-5  ">
                    <div className="w-full bg-white rounded-lg shadow   sm:max-w-[800px] xl:p-0 ">
                        <div className="p-6 space-y-2 sm:p-8 min-w-[500px]">
                            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-600 md:text-3xl ">Registrarse</h1>
                                <SignupForm></SignupForm>
                        </div>
                    </div>
                </div>
            </section>


        </main>
    );
}
