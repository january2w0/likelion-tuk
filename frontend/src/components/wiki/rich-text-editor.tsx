"use client";

import { useCallback } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import { Markdown } from "@tiptap/markdown";
import { TableKit } from "@tiptap/extension-table";
import { TaskItem } from "@tiptap/extension-task-item";
import { TaskList } from "@tiptap/extension-task-list";
import { Placeholder } from "@tiptap/extensions";
import { Bold, Grid2X2, Italic, List, ListChecks, ListOrdered, Plus, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import styles from "./wiki.module.css";

type BlockType = "paragraph" | "heading-1" | "heading-2" | "heading-3";

const blockItems = [
  { value: "paragraph", label: "본문" },
  { value: "heading-1", label: "큰 제목" },
  { value: "heading-2", label: "제목" },
  { value: "heading-3", label: "소제목" },
] satisfies { value: BlockType; label: string }[];

export function RichTextEditor({
  initialMarkdown,
  onChange,
  placeholder,
}: {
  initialMarkdown: string;
  onChange: (markdown: string) => void;
  placeholder: string;
}) {
  const handleUpdate = useCallback(
    ({ editor }: { editor: { getMarkdown: () => string } }) => {
      queueMicrotask(() => onChange(editor.getMarkdown()));
    },
    [onChange],
  );

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3, 4] } }),
      TableKit,
      TaskList,
      TaskItem.configure({ nested: true }),
      Placeholder.configure({ placeholder }),
      Markdown.configure({ markedOptions: { gfm: true } }),
    ],
    content: initialMarkdown.replace(/^(>.*)\r?\n(?=[^>\r\n])/gm, "$1\n\n"),
    contentType: "markdown",
    immediatelyRender: false,
    shouldRerenderOnTransaction: false,
    onUpdate: handleUpdate,
    editorProps: {
      attributes: {
        class: `${styles.wikiContent} ${styles.compactContent} ${styles.richTextContent}`,
        "aria-label": placeholder,
      },
    },
  });

  const state = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => ({
      block: currentEditor?.isActive("heading", { level: 1 })
        ? "heading-1"
        : currentEditor?.isActive("heading", { level: 2 })
          ? "heading-2"
          : currentEditor?.isActive("heading", { level: 3 })
            ? "heading-3"
            : "paragraph",
      bold: currentEditor?.isActive("bold") ?? false,
      italic: currentEditor?.isActive("italic") ?? false,
      bulletList: currentEditor?.isActive("bulletList") ?? false,
      orderedList: currentEditor?.isActive("orderedList") ?? false,
      taskList: currentEditor?.isActive("taskList") ?? false,
      blockquote: currentEditor?.isActive("blockquote") ?? false,
      table: currentEditor?.isActive("table") ?? false,
    }),
  });

  function setBlock(value: BlockType | null) {
    if (!editor || !value) return;
    const chain = editor.chain().focus();
    if (value === "heading-1") chain.setHeading({ level: 1 }).run();
    else if (value === "heading-2") chain.setHeading({ level: 2 }).run();
    else if (value === "heading-3") chain.setHeading({ level: 3 }).run();
    else chain.setParagraph().run();
  }

  return (
    <div className={styles.richTextEditor}>
      <div className={styles.richTextToolbar} role="toolbar" aria-label="본문 서식">
        <Select
          value={(state?.block ?? "paragraph") as BlockType}
          items={blockItems}
          modal={false}
          onValueChange={setBlock}
        >
          <SelectTrigger size="sm" aria-label="문단 형식">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start" className={styles.richTextBlockSelectContent}>
            <SelectGroup>
              {blockItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <span className={styles.richTextToolbarDivider} aria-hidden="true" />

        <ToolbarButton
          label="굵게"
          active={state?.bold}
          onClick={() => editor?.chain().focus().toggleBold().run()}
        >
          <Bold />
        </ToolbarButton>
        <ToolbarButton
          label="기울임"
          active={state?.italic}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        >
          <Italic />
        </ToolbarButton>
        <ToolbarButton
          label="글머리 기호 목록"
          active={state?.bulletList}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        >
          <List />
        </ToolbarButton>
        <ToolbarButton
          label="번호 목록"
          active={state?.orderedList}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered />
        </ToolbarButton>
        <ToolbarButton
          label="체크 목록"
          active={state?.taskList}
          onClick={() => editor?.chain().focus().toggleTaskList().run()}
        >
          <ListChecks />
        </ToolbarButton>
        <ToolbarButton
          label="인용문"
          active={state?.blockquote}
          onClick={() => editor?.chain().focus().toggleBlockquote().run()}
        >
          <Quote />
        </ToolbarButton>

        <span className={styles.richTextToolbarDivider} aria-hidden="true" />

        {state?.table ? (
          <>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => editor?.chain().focus().addRowAfter().run()}
            >
              <Plus data-icon="inline-start" />
              행
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => editor?.chain().focus().addColumnAfter().run()}
            >
              <Plus data-icon="inline-start" />
              열
            </Button>
          </>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => editor?.chain().focus().insertTable({ rows: 2, cols: 3, withHeaderRow: true }).run()}
          >
            <Grid2X2 data-icon="inline-start" />
            표
          </Button>
        )}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

function ToolbarButton({
  label,
  active = false,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      variant={active ? "secondary" : "ghost"}
      size="icon-xs"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}
