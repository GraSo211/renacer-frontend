import NextAuth, { CustomJWT, CustomUser, NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

export const authConfig: NextAuthConfig = {
    pages: {
        signIn: "/auth/login",
        newUser: "/auth/signup",
    },
    session: {
        strategy: "jwt",
    },
    callbacks: {
        async authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isOnProductPage = nextUrl.pathname.startsWith("/productos");
            if (isOnProductPage) {
                if (isLoggedIn) return true;
                return false; // Redirect unauthenticated users to login page
            } else if (isLoggedIn) {
            }
            return true;
        },

        async jwt({ token, user }) {
            if (user) {
                token.data = user;
                token.exp = jwtDecode((user as CustomUser).jwt).exp;
            }

            return token;
        },
        async session({ session, token }) {
            session.user = token.data as {
                id: string;
                username: string;
                email: string;
                role: string;
                jwt: string;
                emailVerified: Date | null;
            };

            session.expires = new Date(jwtDecode(session.user.jwt).exp! * 1000) as Date & string;

            return session;
        },
    },

    providers: [
        Credentials({
            async authorize(credentials) {
                const { username, password } = credentials;

                const resToken = await fetch("http://localhost:3000/api/auth/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username: username, password: password }),
                });
                if (!resToken.ok) {
                    return null;
                }

                let dataToken;
                try {
                    dataToken = await resToken.json();
                } catch {
                    return null;
                }

                const resUser = await fetch("http://localhost:3000/api/users/email/" + dataToken.username, {
                    method: "GET",
                    headers: {
                        Authorization: "Bearer " + dataToken.jwt,
                    },
                });

                if (!resUser.ok) {
                    return null;
                }
                const dataUser = await resUser.json();
                return { ...dataUser, jwt: dataToken.jwt };
            },
        }),
    ],
};

export const { signIn, signOut, auth, handlers } = NextAuth(authConfig);
