"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Mail, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // 로그인 처리 데모
    setTimeout(() => {
      setIsLoading(false)
      alert("로그인 성공!")
    }, 1500)
  }

  return (
    <div className="min-h-screen pt-28 pb-16 bg-[#08090d] flex items-center justify-center relative overflow-hidden">
      {/* 백그라운드 앰비언트 글로우 */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary/[0.03] rounded-full blur-3xl pointer-events-none animate-subtle-float" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/[0.03] rounded-full blur-3xl pointer-events-none animate-subtle-float" style={{ animationDelay: "2s" }} aria-hidden="true" />
      <div className="absolute inset-0 bg-noise-overlay pointer-events-none opacity-[0.02]" aria-hidden="true" />

      <div className="container max-w-md px-4 relative z-10 animate-reveal">
        {/* 상단 로고 및 타이틀 */}
        <div className="flex flex-col items-center mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
            LIKELION <span className="gradient-text">TUK</span> 로그인
          </h1>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            아기사자들의 도전을 기록하고 공유해보세요.
          </p>
        </div>

        {/* 로그인 카드 */}
        <div className="p-8 rounded-2xl bg-card/30 backdrop-blur-md border border-white/5 elevation-2 card-interactive hover:elevation-3 overflow-hidden relative">
          {/* 카드 코너 액센트 포인트 */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-3xl pointer-events-none" />
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* 이메일 입력 */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                이메일 주소
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  className="h-11 rounded-xl border-border/50 bg-input/50 pl-10 focus-visible:outline-primary"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* 비밀번호 입력 */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  비밀번호
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-primary link-animated font-medium"
                >
                  비밀번호 찾기
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-11 rounded-xl border-border/50 bg-input/50 pl-10 focus-visible:outline-primary"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* 로그인 버튼 */}
            <Button
              type="submit"
              className="w-full h-11 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-colors mt-2"
              disabled={isLoading}
            >
              {isLoading ? "로그인 중..." : "로그인"}
              {!isLoading && <ArrowRight className="size-4 ml-2" />}
            </Button>
          </form>

          {/* 구분선 */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-border/20" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card/0 px-2 text-muted-foreground">간편 로그인</span>
            </div>
          </div>

          {/* 소셜 로그인 */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="h-11 glass border-border/50 rounded-xl flex items-center justify-center gap-2 hover:scale-[var(--scale-hover-lift)] transition-[transform,background] duration-[var(--duration-fast)] text-muted-foreground hover:text-primary"
              type="button"
              disabled={isLoading}
            >
              <span className="text-sm font-medium">Github</span>
            </Button>
            <Button
              variant="outline"
              className="h-11 glass border-border/50 rounded-xl flex items-center justify-center gap-2 hover:scale-[var(--scale-hover-lift)] transition-[transform,background] duration-[var(--duration-fast)] text-muted-foreground hover:text-secondary"
              type="button"
              disabled={isLoading}
            >
              <span className="text-sm font-medium">Google</span>
            </Button>
          </div>

          {/* 가입 안내 */}
          <div className="mt-8 text-center">
            <p className="text-xs text-muted-foreground">
              아직 회원이 아니신가요?{" "}
              <Link href="/register" className="text-primary font-semibold link-animated ml-1">
                회원가입
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
