import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AlertCircle, LogOut } from "lucide-react";

import { auth, signIn, signOut } from "@/auth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import styles from "./login.module.css";

export const metadata: Metadata = {
  title: "계정 로그인 | LIKELION TUK",
  description: "등록된 동아리 회원을 위한 Google 계정 로그인",
  robots: { index: false, follow: false },
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

function loginErrorMessage(error: string | undefined) {
  if (!error) return null;
  if (error === "AccessDenied") {
    return "회원 DB에 등록된 활동 회원의 노션 계정과 일치하지 않습니다.";
  }
  return "로그인을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.";
}

export default function LoginPage(props: LoginPageProps) {
  return (
    <Suspense fallback={<div data-surface="stage" className={styles.page} />}>
      <LoginPageContent {...props} />
    </Suspense>
  );
}

async function LoginPageContent({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  const authConfigured = Boolean(
    process.env.AUTH_SECRET &&
    process.env.AUTH_GOOGLE_ID &&
    process.env.AUTH_GOOGLE_SECRET,
  );
  const session = authConfigured ? await auth() : null;
  const errorMessage = loginErrorMessage(error);

  async function loginWithGoogle() {
    "use server";
    await signIn("google", { redirectTo: "/" });
  }

  async function logout() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <div className={styles.page} data-surface="stage">
      <section className={styles.shell} aria-label="회원 계정 인증">
        <div className={styles.loginPanel}>
          <Card className={styles.authCard}>
            <CardHeader className={styles.cardHeader}>
              <Link
                href="/"
                className={styles.brand}
                aria-label="LIKELION TUK 메인으로 이동"
              >
                <Image
                  src="/likelion_logo1.png"
                  alt=""
                  width={32}
                  height={32}
                  className={styles.brandLogo}
                />
                <span className={styles.brandName}>
                  LIKELION <span>TUK</span>
                </span>
              </Link>
              <CardTitle>
                <h1 id="login-heading">
                  {session ? (
                    `${session.user?.name ?? "회원"}님, 다시 만나 반갑습니다.`
                  ) : (
                    <>
                      배우고 연결하며 함께 만든 성장,
                      <br />
                      <span className={styles.headlineAccent}>
                        다음 도전으로 이어가세요.
                      </span>
                    </>
                  )}
                </h1>
              </CardTitle>
            </CardHeader>

            <CardContent className={styles.cardContent}>
              {errorMessage ? (
                <Alert variant="destructive">
                  <AlertCircle aria-hidden="true" />
                  <AlertTitle>로그인할 수 없습니다</AlertTitle>
                  <AlertDescription>{errorMessage}</AlertDescription>
                </Alert>
              ) : null}

              {!authConfigured ? (
                <Alert>
                  <AlertCircle aria-hidden="true" />
                  <AlertTitle>Google 로그인을 준비 중입니다</AlertTitle>
                  <AlertDescription>
                    OAuth 환경 설정을 마치면 로그인할 수 있습니다.
                  </AlertDescription>
                </Alert>
              ) : null}

              {session ? (
                <div className={styles.account}>
                  <span>로그인된 계정</span>
                  <strong>{session.user?.email}</strong>
                </div>
              ) : (
                <form action={loginWithGoogle}>
                  <Button
                    type="submit"
                    size="touch"
                    variant="secondary"
                    className={styles.primaryAction}
                    disabled={!authConfigured}
                  >
                    <Image
                      src="/google-g-logo.png"
                      alt=""
                      width={18}
                      height={18}
                      className={styles.googleLogo}
                    />
                    Google 계정으로 로그인
                  </Button>
                </form>
              )}
            </CardContent>

            <CardFooter className={styles.cardFooter}>
              {session ? (
                <form action={logout} className={styles.logoutForm}>
                  <Button type="submit" variant="outline" size="touch">
                    <LogOut data-icon="inline-start" aria-hidden="true" />
                    로그아웃
                  </Button>
                </form>
              ) : (
                <p className={styles.inquiry}>
                  <span className={styles.inquiryPrompt}>
                    로그인에 문제가 있나요?
                  </span>{" "}
                  <a
                    className={styles.inquiryLink}
                    href="https://occipital-show-f17.notion.site/3bbf6a73e1d280638a47f59111f62014?pvs=105"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    문의하기
                  </a>
                </p>
              )}
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
