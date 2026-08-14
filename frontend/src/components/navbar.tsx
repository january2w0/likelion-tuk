"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/projects", activePath: "/projects", label: "프로젝트" },
  { href: "/archive", activePath: "/archive", label: "아카이브" },
  { href: "/docs", activePath: "/docs", label: "문서" },
  { href: "/wiki", activePath: "/wiki", label: "위키" },
];

function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar({ accountName }: { accountName?: string | null }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isDesignSystem = pathname.startsWith("/design-system");
  const headerRef = useRef<HTMLElement>(null);
  const [isLightSurface, setIsLightSurface] = useState(
    () =>
      pathname.startsWith("/wiki") ||
      pathname.startsWith("/archive"),
  );
  const usesLightSurface =
    !isDesignSystem &&
    !pathname.startsWith("/docs") &&
    (pathname.startsWith("/wiki") || pathname.startsWith("/archive") || isLightSurface);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    if (isDesignSystem) return;

    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    let animationFrame = 0;

    const readLuminance = (color: string) => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = "rgba(0, 0, 0, 0)";
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);

      const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
      if (alpha < 16) return null;

      const toLinear = (channel: number) => {
        const value = channel / 255;
        return value <= 0.04045
          ? value / 12.92
          : ((value + 0.055) / 1.055) ** 2.4;
      };

      return (
        0.2126 * toLinear(red) +
        0.7152 * toLinear(green) +
        0.0722 * toLinear(blue)
      );
    };

    const sampleBackground = () => {
      animationFrame = 0;
      const headerRect = header.getBoundingClientRect();
      const sampleY = Math.min(
        Math.max(headerRect.height / 2, 1),
        window.innerHeight - 1,
      );
      const sampleXs = [0.16, 0.5, 0.84].map((ratio) =>
        Math.min(Math.max(window.innerWidth * ratio, 1), window.innerWidth - 1),
      );
      const luminances: number[] = [];

      for (const sampleX of sampleXs) {
        const elements = document.elementsFromPoint(sampleX, sampleY);

        for (const element of elements) {
          if (header.contains(element)) continue;

          const luminance = readLuminance(
            window.getComputedStyle(element).backgroundColor,
          );

          if (luminance !== null) {
            luminances.push(luminance);
            break;
          }
        }
      }

      if (luminances.length === 0) return;
      const average =
        luminances.reduce((sum, luminance) => sum + luminance, 0) /
        luminances.length;

      setIsLightSurface((current) =>
        current ? average > 0.42 : average > 0.55,
      );
    };

    const scheduleSample = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(sampleBackground);
    };

    scheduleSample();
    window.addEventListener("scroll", scheduleSample, { passive: true });
    window.addEventListener("resize", scheduleSample);

    return () => {
      window.removeEventListener("scroll", scheduleSample);
      window.removeEventListener("resize", scheduleSample);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [isDesignSystem, pathname]);

  return (
    <header
      ref={headerRef}
      data-tone={usesLightSurface ? "dark-text" : "light-text"}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150",
        isDesignSystem
          ? "border-white/20 bg-[color:var(--sys-stage)]/95"
          : usesLightSurface
          ? "border-slate-900/10 bg-transparent"
          : "border-white/20 bg-transparent",
      )}
    >
      <nav
        className={cn(
          "mx-auto grid h-16 w-full max-w-[var(--sys-container-max)] grid-cols-[minmax(0,1fr)_auto] items-center px-[var(--sys-gutter)] md:grid-cols-[minmax(12rem,1fr)_auto_minmax(12rem,1fr)]",
          usesLightSurface ? "text-slate-950" : "text-white",
        )}
      >
        <Link
          href="/"
          className="group flex items-center gap-2 justify-self-start whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          onClick={() => setIsMobileMenuOpen(false)}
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
            <span className={cn("font-normal", usesLightSurface ? "text-slate-600" : "text-white/65")}>TUK</span>
          </span>
        </Link>

        <div className="hidden items-center justify-self-center md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActiveRoute(pathname, link.activePath) ? "page" : undefined}
              className={cn(
                "inline-flex h-16 items-center px-4 text-sm font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px]",
                isActiveRoute(pathname, link.activePath)
                  ? usesLightSurface
                    ? "font-semibold text-slate-950 focus-visible:outline-primary"
                    : "font-semibold text-white focus-visible:outline-white"
                  : usesLightSurface
                    ? "text-slate-600 hover:text-slate-950 focus-visible:outline-primary active:text-slate-950"
                    : "text-white/60 hover:text-white focus-visible:outline-white active:text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/login"
          className={cn(
            "hidden h-9 items-center justify-self-end pl-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 md:inline-flex",
            usesLightSurface
              ? "text-slate-950 hover:text-[var(--sys-brand-bold)] focus-visible:outline-primary active:text-slate-600"
              : "text-white hover:text-[var(--sys-brand-accent)] focus-visible:outline-white active:text-white/60",
          )}
        >
          {accountName ? `${accountName} 님` : "계정 / 로그인"}
        </Link>

        <Button
          variant="ghost"
          size="icon-touch"
          className={cn(
            "justify-self-end md:hidden",
            usesLightSurface
              ? "text-slate-950 hover:bg-slate-950/5 hover:text-slate-950"
              : "text-white hover:bg-white/10 hover:text-white",
          )}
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
          className={cn(
            "border-t px-[var(--sys-gutter)] pb-4 backdrop-blur-xl md:hidden",
            isDesignSystem
              ? "border-white/20 bg-[color:var(--sys-stage)]/95"
              : usesLightSurface
              ? "border-slate-900/10 bg-transparent"
              : "border-white/20 bg-transparent",
          )}
        >
          <div className={cn("flex flex-col", usesLightSurface ? "text-slate-950" : "text-white")}>
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActiveRoute(pathname, link.activePath) ? "page" : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "grid min-h-12 grid-cols-[2rem_minmax(0,1fr)_auto] items-center border-b text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-4px]",
                  isActiveRoute(pathname, link.activePath)
                    ? usesLightSurface
                      ? "border-slate-900/15 text-slate-950 focus-visible:outline-primary"
                      : "border-white/30 text-white focus-visible:outline-white"
                    : usesLightSurface
                      ? "border-slate-900/15 text-slate-600 hover:text-slate-950 focus-visible:outline-primary active:text-slate-600"
                      : "border-white/30 text-white/60 hover:text-white focus-visible:outline-white active:text-white/60",
                )}
              >
                <span className={cn("font-mono text-[10px]", usesLightSurface ? "text-slate-500" : "text-white/55")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{link.label}</span>
                <span aria-hidden="true">↘</span>
              </Link>
            ))}
            <Link
              href="/login"
              className={cn(
                "mt-4 inline-flex min-h-11 items-center justify-center border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                usesLightSurface
                  ? "border-slate-900/20 text-slate-950 hover:border-slate-900/45 hover:text-primary focus-visible:outline-primary active:bg-slate-950/5"
                  : "border-white/35 text-white hover:border-white hover:text-white/70 focus-visible:outline-white active:bg-white/10",
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {accountName ? `${accountName} 님` : "계정 / 로그인"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
