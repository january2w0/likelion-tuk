"use client";

import { useState } from "react";
import { LogIn, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { useAuthStore } from "@/store/auth-store";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  modal?: boolean;
};

export function AuthDialog({ open, onOpenChange, modal = true }: Props) {
  const [studentId, setStudentId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/wiki/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "인증 정보를 확인하지 못했습니다.");
        return;
      }

      login(data);
      onOpenChange(false);
      setStudentId("");
    } catch {
      setError("서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal={modal}>
      <DialogContent className="overflow-hidden p-0 sm:max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="border-b border-border px-6 pt-6 pr-14 pb-5">
            <div className="mb-4 flex items-center gap-2 text-primary [font-size:var(--sys-type-meta-size)] [font-weight:var(--sys-type-meta-weight)] [line-height:var(--sys-type-meta-leading)] [letter-spacing:.08em] [&_svg]:size-4">
              <ShieldCheck aria-hidden="true" />
              <span>WIKI ACCESS</span>
            </div>
            <DialogHeader>
              <DialogTitle>위키 편집 권한 확인</DialogTitle>
              <DialogDescription>
                한국공학대학교 멋쟁이사자처럼 구성원 학번으로 인증합니다.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="px-6 py-5">
            <FieldGroup className="gap-4">
              <Field
                data-invalid={error ? "true" : undefined}
                data-disabled={loading ? "true" : undefined}
              >
                <FieldLabel htmlFor="wiki-auth-student-id">학번</FieldLabel>
                <Input
                  id="wiki-auth-student-id"
                  name="studentId"
                  inputMode="numeric"
                  autoComplete="username"
                  placeholder="예: 2024156040"
                  value={studentId}
                  onChange={(event) => {
                    setStudentId(event.target.value);
                    if (error) setError("");
                  }}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={
                    error
                      ? "wiki-auth-student-id-error"
                      : "wiki-auth-student-id-description"
                  }
                  disabled={loading}
                />
                {error ? (
                  <FieldError id="wiki-auth-student-id-error">{error}</FieldError>
                ) : (
                  <FieldDescription id="wiki-auth-student-id-description">
                    하이픈 없이 숫자만 입력하세요.
                  </FieldDescription>
                )}
              </Field>
            </FieldGroup>
          </div>

          <DialogFooter className="border-t border-border bg-muted/50 px-6 py-4">
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={loading}>
                취소
              </Button>
            </DialogClose>
            <Button type="submit" disabled={loading || !studentId.trim()}>
              {loading ? (
                <>
                  <Spinner data-icon="inline-start" aria-label="인증 중" />
                  인증 중
                </>
              ) : (
                <>
                  <LogIn data-icon="inline-start" aria-hidden="true" />
                  인증하기
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
