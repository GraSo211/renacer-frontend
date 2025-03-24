import { DefaultSession } from "next-auth";

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            username: string;
            email: string;
            role: string;
            jwt: string;
        } & DefaultSession["user"];
    }

    interface CustomUser extends User {
        jwt: string;
    }

    interface CustomJWT extends AdapterUser {
        id: string;
        email: string;
        username: string;
        role: "USER" | "ADMIN"; // Podrías agregar más roles si existen
        jwt: string;
    }
}
