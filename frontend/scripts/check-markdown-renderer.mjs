import assert from "node:assert/strict";

import { parseMarkdownBlocks } from "../src/components/wiki/markdown-blocks.ts";
import { normalizeNotionMarkdown } from "../src/lib/notion-markdown.ts";

const notionTable = `<table header-row="true">
  <tr><td>주차</td><td>주제</td><td>내용</td></tr>
  <tr><td>1주차</td><td>API</td><td>요청 | 응답</td></tr>
</table>`;
const markdown = normalizeNotionMarkdown(notionTable);
const table = parseMarkdownBlocks(markdown)[0];

assert.equal(markdown, [
  "| 주차 | 주제 | 내용 |",
  "| --- | --- | --- |",
  "| 1주차 | API | 요청 \\| 응답 |",
].join("\n"));
assert.equal(table.type, "table");
assert.deepEqual(table.type === "table" ? table.headers : [], ["주차", "주제", "내용"]);
assert.equal(normalizeNotionMarkdown("## 제목\n\n본문"), "## 제목\n\n본문");
assert.equal(
  normalizeNotionMarkdown('<span color="yellow_bg">예시 안내</span><br><br>본문'),
  "예시 안내\n\n본문",
);

const paragraphs = parseMarkdownBlocks("첫 번째 노션 문단\n두 번째 노션 문단");
assert.deepEqual(paragraphs, [
  { type: "paragraph", text: "첫 번째 노션 문단" },
  { type: "paragraph", text: "두 번째 노션 문단" },
]);

const mermaid = parseMarkdownBlocks("```mermaid\nflowchart TD\n  A --> B\n```");
assert.deepEqual(mermaid, [
  { type: "code", language: "mermaid", code: "flowchart TD\n  A --> B" },
]);

console.log("Markdown renderer checks passed.");
