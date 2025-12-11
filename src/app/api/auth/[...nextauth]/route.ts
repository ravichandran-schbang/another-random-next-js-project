import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
    providers: [
        CredentialsProvider({
            // The name to display on the sign in form (e.g. "Sign in with...")
            name: "Credentials",
            credentials: {
                mobileNumber: {},
                password: {}
            },
            async authorize(credentials, req) {

                const response = await fetch('https://adminportal.dhamecha.cloud/api/dhamecha/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ "mobileNumber": credentials?.mobileNumber, "password": credentials?.password })
                });

                const result = await response.json();
                return result;

            }
        })

    ],

    secret: process.env.NEXTAUTH_SECRET,
}

export const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };