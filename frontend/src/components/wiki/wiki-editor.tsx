"use client";

import { useState } from "react";
import { Pencil, Save, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/store/auth-store";
import { AuthDialog } from "./auth-dialog";
import styles from "./wiki.module.css";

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

      <div className={styles.editorToolbar}>
        <div>
          {isAuthenticated && member && (
            <span className={styles.editorIdentity}>
              <strong>{member.name}</strong> 님으로 편집 중
            </span>
          )}
        </div>

        <div className={styles.editorActions}>
          {!isAuthenticated ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAuthOpen(true)}
              className={styles.editorButton}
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
                className={styles.editorButton}
              >
                <X className="size-3" />
                취소
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                disabled={saving}
                className={`${styles.editorButton} ${styles.editorButtonPrimary}`}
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
              className={styles.editorButton}
            >
              <Pencil className="size-3" />
              편집
            </Button>
          )}
        </div>
      </div>

      {error && (
        <div className={styles.editorError} role="alert">
          <AlertCircle className="size-3.5 shrink-0" />
          {error}
        </div>
      )}

      {editing ? (
        <div className={styles.editorForm}>
          <p>
            마크다운 사용 가능:{" "}
            <code># 제목</code>{" "}
            <code>## 소제목</code>{" "}
            <code>- 목록</code>
          </p>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={styles.editorTextarea}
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
      <div className={styles.contentEmpty}>
        <span>EMPTY RECORD</span>
        <p>아직 작성된 내용이 없습니다. 편집 버튼을 눌러 첫 기록을 남겨보세요.</p>
      </div>
    );
  }

  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];

    if (line.startsWith("- ") || line.startsWith("• ")) {
      const items: string[] = [];
      let cursor = index;
      while (
        cursor < lines.length &&
        (lines[cursor].startsWith("- ") || lines[cursor].startsWith("• "))
      ) {
        items.push(lines[cursor].replace(/^[-•] /, ""));
        cursor += 1;
      }
      blocks.push(
        <ul key={`list-${index}`}>
          {items.map((item, itemIndex) => (
            <li key={`${item}-${itemIndex}`}>{item}</li>
          ))}
        </ul>,
      );
      index = cursor - 1;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(<h2 key={`h2-${index}`}>{line.replace(/^# /, "")}</h2>);
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(<h3 key={`h3-${index}`}>{line.replace(/^## /, "")}</h3>);
      continue;
    }

    if (line.trim() === "") {
      continue;
    }

    blocks.push(<p key={`p-${index}`}>{line}</p>);
  }

  return <div className={styles.wikiContent}>{blocks}</div>;
}
