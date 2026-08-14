import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

import { getMemberByEmail } from "@/lib/notion";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async signIn({ account, profile, user }) {
      if (account?.provider !== "google") return false;

      const email = profile?.email?.trim().toLowerCase();
      if (!email || profile?.email_verified !== true) return false;

      try {
        const member = await getMemberByEmail(email);
        if (!member?.isActive) return false;

        user.name = member.name;
        return true;
      } catch {
        return false;
      }
    },
  },
});
