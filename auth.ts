import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Github from 'next-auth/providers/github';
import { PrismaAdapter } from '@auth/prisma-adapter';
import prisma from './lib/prisma';

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({ allowDangerousEmailAccountLinking: true }),
    Github({ allowDangerousEmailAccountLinking: true })
  ],
  session: {
    strategy: 'jwt'
  },
  trustHost: true,
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        // User is available during sign-in
        console.log(user);
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      // @ts-ignore
      session.user.id = token.sub;

      return session;
    }
  }
});
