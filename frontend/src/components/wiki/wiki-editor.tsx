"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, Pencil, Save, Send, Trash2, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { WikiContent } from "./wiki-content";
import styles from "./wiki.module.css";

const RichTextEditor = dynamic(() =>
  import("./rich-text-editor").then((module) => module.RichTextEditor),
);

type Props = {
  pageId: string;
  initialMarkdown: string;
  canEdit: boolean;
  isAuthenticated: boolean;
  editorName?: string;
  initialEditing?: boolean;
  publishable?: boolean;
  showEditHint?: boolean;
  editorFields?: ReactNode;
  editorHeader?: ReactNode;
  editorHeaderFields?: ReactNode;
  editorFormId?: string;
  visualEditing?: boolean;
  textareaPlaceholder?: string;
  saveAction?: (content: string, publish: boolean, fields?: FormData) => Promise<{
    ok: boolean;
    message: string;
  }>;
  deleteAction?: () => Promise<{ ok: boolean; message: string }>;
  deleteRedirect?: string;
};

export function WikiEditor({
  pageId,
  initialMarkdown,
  canEdit,
  isAuthenticated,
  editorName,
  initialEditing = false,
  publishable = false,
  showEditHint = true,
  editorFields,
  editorHeader,
  editorHeaderFields,
  editorFormId,
  visualEditing = false,
  textareaPlaceholder = "위키 내용을 작성하세요...",
  saveAction,
  deleteAction,
  deleteRedirect = "/",
}: Props) {
  const router = useRouter();
  const editorFieldsRef = useRef<HTMLFormElement>(null);
  const [editing, setEditing] = useState(initialEditing && canEdit);
  const [previewing, setPreviewing] = useState(false);
  const [content, setContent] = useState(initialMarkdown);
  const [savedContent, setSavedContent] = useState(initialMarkdown);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [fieldsDirty, setFieldsDirty] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const dirty = editing && (content !== savedContent || fieldsDirty);
  const handleVisualContentChange = useCallback((markdown: string) => {
    setContent(markdown);
    setMessage("");
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const warnBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    const warnBeforeLink = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest("a[href]");
      if (anchor && !window.confirm("저장하지 않은 내용이 있습니다. 페이지를 이동할까요?")) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", warnBeforeUnload);
    document.addEventListener("click", warnBeforeLink, true);
    return () => {
      window.removeEventListener("beforeunload", warnBeforeUnload);
      document.removeEventListener("click", warnBeforeLink, true);
    };
  }, [dirty]);

  useEffect(() => {
    const form = editorFieldsRef.current;
    if (!editing || !form) return;
    const markFieldsDirty = () => setFieldsDirty(true);

    form.addEventListener("wiki-editor-fields-dirty", markFieldsDirty);
    return () => form.removeEventListener("wiki-editor-fields-dirty", markFieldsDirty);
  }, [editing]);

  useEffect(() => {
    if (!message) return;
    const timeoutId = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [message]);

  async function handleSave(publish = false) {
    if (!canEdit || saving || deleting) return;
    if (editorFieldsRef.current && !editorFieldsRef.current.reportValidity()) return;
    setSaving(true);
    setError("");
    setMessage("");

    try {
      if (saveAction) {
        const fields = editorFieldsRef.current
          ? new FormData(editorFieldsRef.current)
          : undefined;
        const result = await saveAction(content, publish, fields);
        if (!result.ok) {
          setError(result.message);
          return;
        }
        setMessage(result.message);
      } else {
        const res = await fetch("/api/wiki/content", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pageId, content }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "저장에 실패했습니다.");
          return;
        }
        setMessage("저장되었습니다.");
      }

      setSavedContent(content);
      setFieldsDirty(false);
      setPreviewing(false);
      if (publish || !publishable) setEditing(false);
      if (saveAction) router.refresh();
    } catch {
      setError("저장 중 오류가 발생했습니다.");
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    if (dirty && !window.confirm("저장하지 않은 내용을 버릴까요?")) return;
    editorFieldsRef.current?.reset();
    setContent(savedContent);
    setEditing(false);
    setPreviewing(false);
    setFieldsDirty(false);
    setError("");
    setMessage("");
  }

  async function handleDelete() {
    if (!deleteAction) return;
    setDeleting(true);
    setError("");

    try {
      const result = await deleteAction();
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setEditing(false);
      setFieldsDirty(false);
      router.replace(deleteRedirect);
      router.refresh();
    } catch {
      setError("삭제 중 오류가 발생했습니다.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div
      data-wiki-editor-state={editing && !previewing ? "editing" : "viewing"}
      className={editorHeader ? styles.editorWithHeader : undefined}
    >
      {(canEdit || showEditHint || message) ? <div className={styles.editorToolbar}>
        <div>
          {canEdit && editorName && (
            <span className={styles.editorIdentity}>
              <strong>{editorName}</strong> 님으로 편집 중
            </span>
          )}
          {showEditHint && isAuthenticated && !canEdit && (
            <span className={styles.editorIdentity}>본인의 위키만 편집할 수 있습니다.</span>
          )}
        </div>

        <div className={styles.editorActions}>
          {message ? (
            <span className={styles.editorStatus} role="status">
              {message}
            </span>
          ) : null}
          {showEditHint && !isAuthenticated ? (
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                styles.editorButton,
              )}
            >
              <Pencil className="size-3" />
              편집하려면 로그인
            </Link>
          ) : editing ? (
            <>
              {deleteAction ? (
                <AlertDialog>
                  <AlertDialogTrigger
                    render={<Button type="button" variant="destructive" size="sm" />}
                    disabled={saving || deleting}
                  >
                    <Trash2 data-icon="inline-start" aria-hidden="true" />
                    삭제
                  </AlertDialogTrigger>
                  <AlertDialogContent data-surface="sheet">
                    <AlertDialogHeader>
                      <AlertDialogTitle>세션을 삭제할까요?</AlertDialogTitle>
                      <AlertDialogDescription>
                        세션은 아카이브에서 사라지고 Notion 휴지통으로 이동합니다.
                        저장하지 않은 변경 사항도 사라집니다.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel type="button" autoFocus>취소</AlertDialogCancel>
                      <AlertDialogAction
                        type="button"
                        variant="destructive"
                        onClick={() => void handleDelete()}
                      >
                        세션 삭제
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              ) : null}
              {!visualEditing ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPreviewing((value) => !value)}
                  disabled={saving || deleting}
                  className={styles.editorButton}
                >
                  <Eye className="size-3" />
                  {previewing ? "계속 편집" : "미리보기"}
                </Button>
              ) : null}
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
                disabled={saving || deleting}
              >
                <X className="size-3" />
                취소
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSave(false)}
                disabled={deleting}
                loading={saving}
                loadingLabel="저장 중..."
              >
                <Save className="size-3" />
                {publishable ? "임시 저장" : "저장"}
              </Button>
              {publishable ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSave(true)}
                  disabled={saving || deleting}
                  aria-busy={saving || undefined}
                >
                  <Send className="size-3" />
                  공개
                </Button>
              ) : null}
            </>
          ) : canEdit ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditing(true)}
            >
              <Pencil className="size-3" />
              편집
            </Button>
          ) : null}
        </div>
      </div> : null}

      {(!editing || previewing || !editorHeaderFields) ? editorHeader : null}

      {error && (
        <div className={styles.editorError} role="alert">
          <AlertCircle className="size-3.5 shrink-0" />
          {error}
        </div>
      )}

      {editing && !previewing ? (
        <div className={styles.editorForm}>
          {(editorHeaderFields || editorFields) ? (
            <form
              ref={editorFieldsRef}
              id={editorFormId}
              className="mb-6 border-b border-border pb-6"
              onChangeCapture={() => setFieldsDirty(true)}
              onSubmit={(event) => {
                event.preventDefault();
                void handleSave(false);
              }}
            >
              {editorHeaderFields}
              {editorFields}
            </form>
          ) : null}
          {visualEditing ? (
            <RichTextEditor
              initialMarkdown={savedContent}
              onChange={handleVisualContentChange}
              placeholder={textareaPlaceholder}
            />
          ) : (
            <>
              <p>
                마크다운 사용 가능:{" "}
                <code># 제목</code>{" "}
                <code>## 소제목</code>{" "}
                <code>- 목록</code>{" "}
                <code>| 표 |</code>{" "}
                <code>- [ ] 체크</code>
              </p>
              <Textarea
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setMessage("");
                }}
                className={styles.editorTextarea}
                placeholder={textareaPlaceholder}
              />
            </>
          )}
        </div>
      ) : (
        <WikiContent text={content} />
      )}
    </div>
  );
}
