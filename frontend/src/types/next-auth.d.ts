import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      memberId?: string;
      isExecutive: boolean;
    };
  }

  interface User {
    memberId?: string;
    isExecutive?: boolean;
  }
}
