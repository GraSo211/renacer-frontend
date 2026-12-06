import { PageHeading } from "@/components/ui/PageHeading";

import { auth } from "@/auth.config";
import Pagination from "@/components/utilComponents/Pagination";

import { redirect } from "next/navigation";

import { UsersTable } from "../../../components/adminComponents/usersComponents/UsersTable";
import { getPaginatedUsers } from "@/actions/user/getPaginatedUsers";

export const metadata = {
    title: "Usuarios",
};

interface UserPageable {
    content: User[];
    pageable: undefined;
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: undefined;
    numberOfElements: number;
    first: boolean;
    empty: boolean;
}

interface User {
    id: string;
    username: string;
    email: string;
    role: string;

}

interface Res {
    users?: UserPageable;
    ok: boolean;
}

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function page({ searchParams }: Props) {



    const session = await auth();

    if (session?.user.role !== "ADMIN") {
        redirect("/auth/login");
    }

    
    const size = 10;
    const page = (await searchParams).page ?? 0;
    const res: Res = await getPaginatedUsers(size, Number(page));

    const users: UserPageable = res.users!;
    return (
        <main className="flex flex-col gap-5">
            <PageHeading eyebrow="Administración" title="Usuarios" className="mb-0" />

            <div className="flex flex-col h-full items-center gap-3">
                <UsersTable users={users.content} />
                <Pagination totalPages={users.totalPages} firstPage={users.first} lastPage={users.last} />
            </div>
        </main>
    );
}
