"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";

const lightFooterTheme = {
  "--background": "oklch(0.985 0.012 214)",
  "--foreground": "oklch(0.20 0.035 232)",
  "--muted-foreground": "oklch(0.48 0.035 225)",
  "--border": "oklch(0.88 0.018 220)",
  "--primary": "oklch(0.63 0.18 235)",
  "--secondary": "oklch(0.94 0.045 205)",
} as CSSProperties;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();
  const usesLightTheme =
    pathname === "/" ||
    pathname.startsWith("/wiki") ||
    pathname.startsWith("/archive");

  return (
    <footer
      className="border-t border-border bg-background text-foreground"
      style={usesLightTheme ? lightFooterTheme : undefined}
    >
      <div className="mx-auto w-full max-w-[var(--sys-container-max)] px-[var(--sys-gutter)] pb-10 pt-9">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Image
                src="/likelion_logo1.png"
                alt="멋쟁이사자처럼 로고"
                width={32}
                height={32}
                className="inline-block size-7 object-contain sm:size-8"
              />
              <span className="text-[22px] font-semibold tracking-tight">
                LIKELION{" "}
                <span className="font-normal text-muted-foreground">TUK</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              함께 성장하고, 함께 도전하는 IT 창업 동아리
            </p>
          </div>

          <nav
            className="flex items-center gap-3"
            aria-label="푸터 이동"
          >
            <Link
              href="https://occipital-show-f17.notion.site/3bbf6a73e1d280638a47f59111f62014?pvs=105"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="문의하기"
              className="inline-flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:text-secondary"
            >
              <Mail className="size-6" aria-hidden="true" />
            </Link>
            <a
              href="https://instagram.com/likelion_tuk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:text-secondary"
            >
              <InstagramIcon className="size-6" />
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-4 [font-size:var(--sys-type-meta-size)] [line-height:var(--sys-type-meta-leading)] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>한국공학대학교 · 멋쟁이사자처럼</p>
          <p>Copyright &copy; 2026 LIKELION TUK</p>
        </div>
      </div>
    </footer>
  );
}
