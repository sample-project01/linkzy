import { prismaClient } from "@/prisma/client";
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";


export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        userName: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        console.log("credentials"+JSON.stringify(credentials,))

        try {
          const existedUser = await prismaClient.user.findUnique({
          where:{
            userName:credentials?.userName
          }
        })
        if(!existedUser) return null

        const checkPass=await bcrypt.compare(credentials?.password!,existedUser.password)
        if(!checkPass) return null


        const User={id:String(existedUser.id),email:existedUser.userName}
        if(!User) return null
        else{
            return User
        }
          
        } catch (error) {
          return null
          
        }

        
       
       

      
    },})
  ],
  pages: {
    signIn: "/auth/login", 
    newUser: "/dashboard",
    signOut:"/"

  },
  secret: process.env.NEXTAUTH_SECRET,

  callbacks:{
     async jwt({ token, user}) {
      if(user)
        token.id = user.id
      return token
    },
    async session({session,token}){
      if(token?.id){
        session.user.id = token.id;
      }
      return session
    },
  
    

  }
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };

