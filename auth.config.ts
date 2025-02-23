import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";



export const { handlers, signIn, signOut, auth } = NextAuth({

    callbacks:{
        jwt({token, user}){
            if(user) token.data = user;
            return token;
        },
        session({session,token,user}){
            
            session.user = token.data as any;
            return session;
        }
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

                let dataUser;
                try {
                    dataUser = await resUser.json();
                } catch {
                    return null;
                }

                return dataUser;
            },
        }),
    ],

    secret: process.env.NEXTAUTH_SECRET,
});
