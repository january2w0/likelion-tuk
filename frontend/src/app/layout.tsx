import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
} from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { SiteFrame } from "@/components/site-frame";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ThemeProvider } from "@/components/theme-provider";
import { auth } from "@/auth";

const geistSans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz", "wdth"],
  display: "swap",
});

const siteDescription =
  "한국공대 멋사(멋사 한국공대), 멋쟁이사자처럼 한국공학대학교 지부입니다. 함께 성장하고 도전하는 IT 창업 동아리입니다.";

export const metadata: Metadata = {
  metadataBase: new URL("https://likelion-tuk.org"),
  applicationName: "LIKELION TUK",
  title: "LIKELION TUK | 멋쟁이사자처럼 한국공학대학교",
  description: siteDescription,
  keywords: [
    "한국공대 멋사",
    "멋사 한국공대",
    "한국공학대학교 멋쟁이사자처럼",
    "멋쟁이사자처럼 한국공학대학교",
    "LIKELION TUK",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "LIKELION TUK",
    title: "LIKELION TUK | 멋쟁이사자처럼 한국공학대학교",
    description: siteDescription,
  },
  twitter: {
    card: "summary",
    title: "LIKELION TUK | 멋쟁이사자처럼 한국공학대학교",
    description: siteDescription,
  },
  icons: {
    icon: [
      {
        url: "/likelion-apple-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
    apple: [
      {
        url: "/likelion-apple-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
};

async function AuthenticatedNavbar() {
  const session = await auth();
  return <Navbar accountName={session?.user?.name} />;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`dark bg-background ${geistSans.variable} ${geistMono.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <SmoothScroll>
            <SiteFrame
              navigation={(
                <Suspense fallback={<Navbar />}>
                  <AuthenticatedNavbar />
                </Suspense>
              )}
            >
              {children}
            </SiteFrame>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
