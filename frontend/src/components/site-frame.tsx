"use client";

import { usePathname, useSelectedLayoutSegments } from "next/navigation";
import type { ReactNode } from "react";

import { Footer } from "@/components/footer";

export function SiteFrame({
  children,
  navigation,
}: {
  children: ReactNode;
  navigation: ReactNode;
}) {
  const pathname = usePathname();
  const segments = useSelectedLayoutSegments();
  const isStandalone = pathname === "/login";
  // Use the active route, not the DOM of pages retained by Next.js Activity.
  const hasLightFooter = segments[0] === "(main)" && (
    segments.length === 1 || segments[1] === "archive" || segments[1] === "wiki"
  );

  return (
    <>
      {!isStandalone && navigation}
      <main className="min-h-screen flex-grow">{children}</main>
      {!isStandalone && <Footer tone={hasLightFooter ? "light" : "dark"} />}
    </>
  );
}
