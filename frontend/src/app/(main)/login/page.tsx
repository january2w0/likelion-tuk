import type { Metadata } from "next";
import { Suspense } from "react";
import { AlertCircle, KeyRound, LogOut } from "lucide-react";

import { auth, signIn, signOut } from "@/auth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import styles from "./login.module.css";

export const metadata: Metadata = {
  title: "계정 로그인 | LIKELION TUK",
  description: "등록된 동아리 회원을 위한 Google 계정 로그인",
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
    <Suspense fallback={<main data-surface="stage" className={styles.page} />}>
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
        <aside className={styles.brandPanel}>
          <div>
            <p className={styles.brandLabel}>LIKELION TUK · MEMBER SPACE</p>
            <h2>활동 회원을 위한 하나의 입구.</h2>
            <p className={styles.brandDescription}>
              별도의 비밀번호 없이, 회원 DB의 노션 계정에 등록된 Google 이메일로
              본인 여부를 확인합니다.
            </p>
          </div>

          <dl className={styles.principles}>
            <div>
              <dt>인증 방식</dt>
              <dd>Google OAuth</dd>
            </div>
            <div>
              <dt>접근 대상</dt>
              <dd>등록된 활동 회원</dd>
            </div>
          </dl>
        </aside>

        <div className={styles.authPanel}>
          <Card className={styles.authCard}>
            <CardHeader>
              <p className={styles.eyebrow}>ACCOUNT</p>
              <CardTitle>
                <h1 id="login-heading">
                  {session ? `${session.user?.name ?? "회원"}님, 반갑습니다` : "회원 로그인"}
                </h1>
              </CardTitle>
              <CardDescription>
                {session
                  ? "Google 계정 인증이 완료되었습니다."
                  : "회원 DB의 노션 계정으로 등록한 Google 계정을 선택해 주세요."}
              </CardDescription>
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
                    className={styles.primaryAction}
                    disabled={!authConfigured}
                  >
                    <KeyRound data-icon="inline-start" aria-hidden="true" />
                    Google 계정으로 계속하기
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
                <p>이름과 노션 계정 이메일은 회원 여부 확인에만 사용합니다.</p>
              )}
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
