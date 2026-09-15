import NextAuth, { type Session } from "next-auth";
import Google from "next-auth/providers/google";

import { getMemberByEmail, type Member } from "@/lib/notion";
import { getCachedMemberByEmail } from "@/lib/notion-cache";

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
        user.memberId = member.notionPageId;
        user.isExecutive = member.isExecutive;
        return true;
      } catch {
        return false;
      }
    },
    jwt({ token, user }) {
      if (user?.memberId) {
        token.memberId = user.memberId;
        token.isExecutive = Boolean(user.isExecutive);
      }
      return token;
    },
    session({ session, token }) {
      session.user.memberId = typeof token.memberId === "string" ? token.memberId : undefined;
      session.user.isExecutive = Boolean(token.isExecutive);
      return session;
    },
  },
});

type SessionMember = Pick<Member, "name" | "notionPageId" | "isExecutive" | "isActive">;

export async function getAuthContext(): Promise<{
  session: Session | null;
  member: SessionMember | null;
}> {
  const session = await auth();
  const user = session?.user;

  if (!user?.email) return { session, member: null };
  if (user.memberId) {
    return {
      session,
      member: {
        name: user.name ?? "회원",
        notionPageId: user.memberId,
        isExecutive: user.isExecutive,
        isActive: true,
      },
    };
  }

  const member = await getCachedMemberByEmail(user.email).catch(() => null);
  return { session, member: member?.isActive ? member : null };
}
