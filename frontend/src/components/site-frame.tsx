"use client";

import { usePathname } from "next/navigation";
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
  const isStandalone = pathname === "/login";

  return (
    <>
      {!isStandalone && navigation}
      <main className="min-h-screen flex-grow">{children}</main>
      {!isStandalone && <Footer />}
    </>
  );
}
