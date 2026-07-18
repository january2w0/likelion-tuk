"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/projects", label: "프로젝트" },
  { href: "/archive", label: "아카이브" },
  { href: "/docs", label: "문서" },
  { href: "/wiki", label: "위키" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background">
      <nav className="container mx-auto grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center px-4 md:grid-cols-[minmax(12rem,1fr)_auto_minmax(12rem,1fr)]">
        <Link
          href="/"
          className="group flex items-center gap-3 justify-self-start whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Image
            src="/likelion_logo1.png"
            alt="멋쟁이사자처럼 로고"
            width={28}
            height={28}
            className="inline-block object-contain size-6 sm:size-7"
          />
          <span className="font-semibold text-lg tracking-tight">
            LIKELION{" "}
            <span className="text-muted-foreground font-normal">TUK</span>
          </span>
          <span className="hidden border-l border-border pl-3 font-mono text-[10px] font-medium text-muted-foreground xl:inline">
            한국공학대학교
          </span>
        </Link>

        <div className="hidden items-center justify-self-center md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "inline-flex h-16 items-center border-b px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-primary active:text-foreground",
                pathname === link.href
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/login"
          className="hidden h-9 items-center justify-self-end border-l border-border pl-6 text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:text-secondary md:inline-flex"
        >
          계정 / 로그인
        </Link>

        <Button
          variant="ghost"
          size="icon"
          className="justify-self-end md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </nav>

      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background px-4 pb-4 md:hidden"
        >
          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "grid min-h-12 grid-cols-[2rem_minmax(0,1fr)_auto] items-center border-b border-border text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-primary active:text-secondary",
                  pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="font-mono text-[10px] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{link.label}</span>
                <span aria-hidden="true">↘</span>
              </Link>
            ))}
            <Link
              href="/login"
              className="mt-4 inline-flex min-h-11 items-center justify-center border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:bg-muted"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              계정 / 로그인
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
