import { DocsCodeBlock } from "@/components/ui/docs-code-block";
import { cn } from "@/lib/utils";
import { parseMarkdownBlocks } from "./markdown-blocks";
import { MermaidDiagram } from "./mermaid-diagram";
import styles from "./wiki.module.css";

export function WikiContent({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  if (!text.trim()) {
    return (
      <div className={styles.contentEmpty}>
        <span>EMPTY RECORD</span>
        <p>아직 작성된 내용이 없습니다. 편집 버튼을 눌러 첫 기록을 남겨보세요.</p>
      </div>
    );
  }

  return (
    <div
      className={cn(styles.wikiContent, styles.compactContent, className)}
    >
      {parseMarkdownBlocks(text).map((block, index) => {
        if (block.type === "code") {
          if (block.language.trim().toLowerCase() === "mermaid") {
            return <MermaidDiagram key={index} code={block.code} />;
          }
          return <DocsCodeBlock key={index} code={block.code} language={block.language || "plain text"} className="my-6" />;
        }
        if (block.type === "heading") {
          const props = { id: markdownHeadingId(block.text), children: inlineMarkdown(block.text) };
          if (block.level === 2) return <h2 key={index} {...props} />;
          if (block.level === 3) return <h3 key={index} {...props} />;
          return <h4 key={index} {...props} />;
        }
        if (block.type === "unordered-list") return <ul className={styles.markdownUnorderedList} key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{inlineMarkdown(item)}</li>)}</ul>;
        if (block.type === "ordered-list") return <ol className={styles.markdownOrderedList} key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{inlineMarkdown(item)}</li>)}</ol>;
        if (block.type === "task-list") return <ul className={styles.taskList} key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}><input type="checkbox" checked={item.checked} readOnly tabIndex={-1} />{inlineMarkdown(item.text)}</li>)}</ul>;
        if (block.type === "table") return (
          <div className={styles.markdownTableWrap} key={index} tabIndex={0} role="region" aria-label="표 가로 스크롤 영역">
            <table>
              <thead><tr>{block.headers.map((cell, cellIndex) => <th key={cellIndex} style={{ textAlign: block.alignments[cellIndex] }}>{inlineMarkdown(cell)}</th>)}</tr></thead>
              <tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{block.headers.map((_, cellIndex) => <td key={cellIndex} style={{ textAlign: block.alignments[cellIndex] }}>{inlineMarkdown(row[cellIndex] ?? "")}</td>)}</tr>)}</tbody>
            </table>
          </div>
        );
        if (block.type === "callout") return <aside className={styles.markdownCallout} data-tone={block.tone} key={index} role="note"><strong>{block.title}</strong><p>{inlineMarkdown(block.text)}</p></aside>;
        if (block.type === "blockquote") return <blockquote className={styles.markdownBlockquote} key={index}>{inlineMarkdown(block.text)}</blockquote>;
        if (block.type === "separator") return <hr className={styles.markdownSeparator} key={index} />;
        return <p key={index}>{inlineMarkdown(block.text)}</p>;
      })}
    </div>
  );
}

function inlineMarkdown(text: string) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|~~[^~]+~~|\*[^*]+\*|_[^_]+_|\[[^\]]+\]\((?:https?:\/\/|\/)[^)]+\)|<https?:\/\/[^>]+>)/g).filter(Boolean).map((part, index) => {
    if ((part.startsWith("**") && part.endsWith("**")) || (part.startsWith("__") && part.endsWith("__"))) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    if (part.startsWith("~~") && part.endsWith("~~")) return <del key={index}>{part.slice(2, -2)}</del>;
    if ((part.startsWith("*") && part.endsWith("*")) || (part.startsWith("_") && part.endsWith("_"))) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith("<http") && part.endsWith(">")) return <a key={index} href={part.slice(1, -1)}>{part.slice(1, -1)}</a>;
    const link = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)]+)\)$/);
    if (link) return <a key={index} href={link[2].replace(/^https:\/\/app\.notion\.com(?=\/docs\/)/, "")}>{link[1]}</a>;
    return part;
  });
}

function markdownHeadingId(title: string) {
  return title.trim().toLocaleLowerCase("ko").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
}
