"use client";

import { useState } from "react";
import { Pencil, Save, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/store/auth-store";
import { AuthDialog } from "./auth-dialog";

type Props = {
  pageId: string;
  initialMarkdown: string;
};

export function WikiEditor({ pageId, initialMarkdown }: Props) {
  const { isAuthenticated, member } = useAuthStore();
  const [authOpen, setAuthOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(initialMarkdown);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (!member) return;
    setSaving(true);
    setError("");

    try {
      const res = await fetch("/api/wiki/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageId, content, studentId: member.studentId }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "저장에 실패했습니다.");
        return;
      }

      setEditing(false);
    } catch {
      setError("저장 중 오류가 발생했습니다.");
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    setContent(initialMarkdown);
    setEditing(false);
    setError("");
  }

  return (
    <>
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />

      <div className="flex items-center justify-between mb-4">
        <div>
          {isAuthenticated && member && (
            <span className="text-xs text-muted-foreground">
              <span className="text-primary font-medium">{member.name}</span> 님으로 편집 중
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!isAuthenticated ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAuthOpen(true)}
              className="text-xs gap-1.5"
            >
              <Pencil className="size-3" />
              편집하려면 로그인
            </Button>
          ) : editing ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
                disabled={saving}
                className="text-xs gap-1.5"
              >
                <X className="size-3" />
                취소
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                disabled={saving}
                className="text-xs gap-1.5"
              >
                <Save className="size-3" />
                {saving ? "저장 중..." : "저장"}
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditing(true)}
              className="text-xs gap-1.5 border-primary/50 text-primary hover:bg-primary/10"
            >
              <Pencil className="size-3" />
              편집
            </Button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-xs text-destructive mb-3 p-2 bg-destructive/10 rounded-md">
          <AlertCircle className="size-3.5 shrink-0" />
          {error}
        </div>
      )}

      {editing ? (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">
            마크다운 사용 가능:{" "}
            <code className="bg-muted px-1 rounded"># 제목</code>{" "}
            <code className="bg-muted px-1 rounded">## 소제목</code>{" "}
            <code className="bg-muted px-1 rounded">- 목록</code>
          </p>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[400px] font-mono text-sm bg-muted/30 border-border resize-y"
            placeholder="위키 내용을 작성하세요..."
          />
        </div>
      ) : (
        <WikiContent text={content} />
      )}
    </>
  );
}

function WikiContent({ text }: { text: string }) {
  if (!text.trim()) {
    return (
      <p className="text-muted-foreground text-sm italic">
        아직 작성된 내용이 없습니다. 편집 버튼을 눌러 위키를 작성해보세요.
      </p>
    );
  }

  const lines = text.split("\n");

  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        if (line.startsWith("# ")) {
          return (
            <h2
              key={i}
              className="text-xl font-bold text-foreground border-b border-border pb-1 mt-6 first:mt-0"
            >
              {line.replace(/^# /, "")}
            </h2>
          );
        }
        if (line.startsWith("## ")) {
          return (
            <h3 key={i} className="text-base font-semibold text-foreground mt-4">
              {line.replace(/^## /, "")}
            </h3>
          );
        }
        if (line.startsWith("- ") || line.startsWith("• ")) {
          return (
            <li key={i} className="text-sm text-muted-foreground ml-4 list-disc">
              {line.replace(/^[-•] /, "")}
            </li>
          );
        }
        if (line.trim() === "") {
          return <div key={i} className="h-2" />;
        }
        return (
          <p key={i} className="text-sm text-muted-foreground leading-relaxed">
            {line}
          </p>
        );
      })}
    </div>
  );
}
