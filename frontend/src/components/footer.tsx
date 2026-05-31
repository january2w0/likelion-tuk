import Link from "next/link";
import Image from "next/image";
import { Camera, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-card/30">
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Left: Brand & Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/likelion_logo1.png"
                alt="멋쟁이사자처럼 로고"
                width={28}
                height={28}
                className="inline-block object-contain size-6 sm:size-7"
              />
              <span className="font-semibold tracking-tight">
                멋쟁이사자처럼 한국공학대학교
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md">
              함께 성장하고, 함께 도전하는 IT 창업 동아리
            </p>
            <p className="text-muted-foreground/60 text-xs">
              Copyright &copy; {new Date().getFullYear()} LIKELION TUK. All
              rights reserved.
            </p>
          </div>

          {/* Right: Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://pf.kakao.com/_example"
              target="_blank"
              rel="noopener noreferrer"
              className="size-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-orange transition-all"
              aria-label="카카오톡 채널"
            >
              <MessageCircle className="size-5" />
            </a>
            <a
              href="https://instagram.com/likelion_tuk"
              target="_blank"
              rel="noopener noreferrer"
              className="size-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-secondary hover:glow-aqua transition-all"
              aria-label="인스타그램"
            >
              <Camera className="size-5" />
            </a>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-8 pt-8 border-t border-border/30 flex flex-wrap gap-6 text-sm text-muted-foreground">
          <Link
            href="/projects"
            className="hover:text-primary transition-colors"
          >
            프로젝트
          </Link>
          <Link
            href="/archive"
            className="hover:text-primary transition-colors"
          >
            아카이브
          </Link>
          <Link href="/docs" className="hover:text-primary transition-colors">
            문서
          </Link>
        </div>
      </div>
    </footer>
  );
}
