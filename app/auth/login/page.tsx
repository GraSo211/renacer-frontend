import { auth } from "@/auth.config";
import LoginForm from "@/components/authComponents/LoginForm";
import { redirect } from "next/navigation";

export default async function Page() {
    const session = await auth();
    if (session?.user) {
        redirect("/");
    }

    return (
        <main>
            <section className="bg-cream-100 grid h-full place-content-center">
                <div className="flex flex-col px-6 my-5 items-center">
                    <div className="w-full bg-white rounded-card shadow-lift border border-cream-200 sm:max-w-[800px] p-6 sm:p-8 lg:min-w-[500px]">
                        <h1 className="text-xl font-bold tracking-tight text-brown-800 md:text-3xl">Ingresar</h1>
                        <LoginForm />
                    </div>
                </div>
            </section>
        </main>
    );
}
