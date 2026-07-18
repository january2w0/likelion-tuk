import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Image
                src="/likelion_logo1.png"
                alt="멋쟁이사자처럼 로고"
                width={28}
                height={28}
                className="inline-block object-contain size-6 sm:size-7"
              />
              <span className="text-xl font-semibold tracking-tight">
                LIKELION{" "}
                <span className="font-normal text-muted-foreground">TUK</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              함께 성장하고, 함께 도전하는 IT 창업 동아리
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"
            aria-label="푸터 이동"
          >
            <Link
              href="/projects"
              className="whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:text-secondary"
            >
              프로젝트
            </Link>
            <Link
              href="/docs"
              className="whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:text-secondary"
            >
              문서
            </Link>
            <a
              href="https://instagram.com/likelion_tuk"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:text-secondary"
            >
              Instagram ↗
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-4 font-mono text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>한국공학대학교 · 멋쟁이사자처럼</p>
          <p>Copyright &copy; {new Date().getFullYear()} LIKELION TUK</p>
        </div>
      </div>
    </footer>
  );
}
