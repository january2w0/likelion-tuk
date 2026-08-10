export type MarkdownBlock =
  | { type: "code"; language: string; code: string }
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "unordered-list"; items: string[] }
  | { type: "ordered-list"; items: string[] }
  | { type: "task-list"; items: { checked: boolean; text: string }[] }
  | { type: "table"; headers: string[]; rows: string[][]; alignments: ("left" | "center" | "right")[] }
  | { type: "callout"; tone: string; title: string; text: string }
  | { type: "blockquote"; text: string }
  | { type: "separator" }
  | { type: "paragraph"; text: string };

const calloutTitles: Record<string, string> = {
  NOTE: "참고",
  TIP: "팁",
  IMPORTANT: "중요",
  WARNING: "주의",
  CAUTION: "경고",
};

function tableCells(line: string) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replaceAll("\\|", "|"));
}

function tableAlignments(line: string) {
  return tableCells(line).map((cell) => {
    if (cell.startsWith(":") && cell.endsWith(":")) return "center" as const;
    if (cell.endsWith(":")) return "right" as const;
    return "left" as const;
  });
}

function isTable(lines: string[], index: number) {
  if (!lines[index]?.includes("|") || !lines[index + 1]?.includes("|")) return false;
  const dividers = tableCells(lines[index + 1]);
  return dividers.length > 0 && dividers.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isBlockStart(lines: string[], index: number) {
  const line = lines[index] ?? "";
  return /^<table\b/.test(line)
    || /^(#{1,4})\s+/.test(line)
    || /^`{3,}/.test(line)
    || /^\s*[-*+•]\s+/.test(line)
    || /^\s*\d+\.\s+/.test(line)
    || /^>/.test(line)
    || /^\s*(---+|___+|\*\*\*+)\s*$/.test(line)
    || /^\s*<!--/.test(line)
    || /^\s*\[\/\/\]:/.test(line)
    || isTable(lines, index);
}

export function parseMarkdownBlocks(markdown: string): MarkdownBlock[] {
  const lines = markdown.replaceAll("\r\n", "\n").split("\n");
  const blocks: MarkdownBlock[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.trim()) continue;

    if (line.trimStart().startsWith("<!--")) {
      while (index < lines.length && !lines[index].includes("-->")) index += 1;
      continue;
    }
    if (/^\s*\[\/\/\]:/.test(line)) continue;

    const fence = line.match(/^(`{3,})\s*(.*)$/);
    if (fence) {
      const code: string[] = [];
      let cursor = index + 1;
      while (cursor < lines.length && !lines[cursor].startsWith(fence[1])) {
        code.push(lines[cursor]);
        cursor += 1;
      }
      blocks.push({ type: "code", language: fence[2].trim(), code: code.join("\n") });
      index = cursor;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length <= 2 ? 2 : heading[1].length as 3 | 4;
      blocks.push({ type: "heading", level, text: heading[2] });
      continue;
    }

    if (/^<table\b/.test(line)) {
      const html: string[] = [];
      let cursor = index;
      while (cursor < lines.length) {
        html.push(lines[cursor]);
        if (lines[cursor].includes("</table>")) break;
        cursor += 1;
      }
      const source = html.join("\n");
      const rows = [...source.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((row) =>
        [...row[1].matchAll(/<t[dh]>([\s\S]*?)<\/t[dh]>/g)].map((cell) => cell[1].replaceAll("\n", " ").trim()),
      );
      const headers = source.includes('header-row="true"') ? rows.shift() ?? [] : rows[0]?.map((_, cellIndex) => `열 ${cellIndex + 1}`) ?? [];
      blocks.push({ type: "table", headers, rows, alignments: headers.map(() => "left") });
      index = cursor;
      continue;
    }

    if (isTable(lines, index)) {
      const headers = tableCells(line);
      const alignments = tableAlignments(lines[index + 1]);
      const rows: string[][] = [];
      let cursor = index + 2;
      while (cursor < lines.length && lines[cursor].includes("|") && lines[cursor].trim()) {
        rows.push(tableCells(lines[cursor]));
        cursor += 1;
      }
      blocks.push({ type: "table", headers, rows, alignments });
      index = cursor - 1;
      continue;
    }

    if (/^\s*[-*+•]\s+\[[ xX]\]\s+/.test(line)) {
      const items: { checked: boolean; text: string }[] = [];
      let cursor = index;
      while (cursor < lines.length) {
        const task = lines[cursor].match(/^\s*[-*+•]\s+\[([ xX])\]\s+(.+)$/);
        if (!task) break;
        items.push({ checked: task[1].toLowerCase() === "x", text: task[2] });
        cursor += 1;
      }
      blocks.push({ type: "task-list", items });
      index = cursor - 1;
      continue;
    }

    if (/^\s*[-*+•]\s+/.test(line)) {
      const items: string[] = [];
      let cursor = index;
      while (cursor < lines.length) {
        const item = lines[cursor].match(/^\s*[-*+•]\s+(.+)$/);
        if (!item || /^\[[ xX]\]\s+/.test(item[1])) break;
        items.push(item[1]);
        cursor += 1;
      }
      blocks.push({ type: "unordered-list", items });
      index = cursor - 1;
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      let cursor = index;
      while (cursor < lines.length) {
        const item = lines[cursor].match(/^\s*\d+\.\s+(.+)$/);
        if (!item) break;
        items.push(item[1]);
        cursor += 1;
      }
      blocks.push({ type: "ordered-list", items });
      index = cursor - 1;
      continue;
    }

    if (/^>/.test(line)) {
      const quoteLines: string[] = [];
      let cursor = index;
      while (cursor < lines.length && /^>/.test(lines[cursor])) {
        quoteLines.push(lines[cursor].replace(/^>\s?/, ""));
        cursor += 1;
      }
      const callout = quoteLines[0]?.match(/^\\?\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\\?\]$/i);
      if (callout) {
        const tone = callout[1].toUpperCase();
        blocks.push({ type: "callout", tone: tone.toLowerCase(), title: calloutTitles[tone], text: quoteLines.slice(1).join(" ") });
      } else {
        blocks.push({ type: "blockquote", text: quoteLines.join(" ") });
      }
      index = cursor - 1;
      continue;
    }

    if (/^\s*(---+|___+|\*\*\*+)\s*$/.test(line)) {
      blocks.push({ type: "separator" });
      continue;
    }

    const paragraph = [line.trim()];
    let cursor = index + 1;
    while (cursor < lines.length && lines[cursor].trim() && !isBlockStart(lines, cursor)) {
      paragraph.push(lines[cursor].trim());
      cursor += 1;
    }
    blocks.push({ type: "paragraph", text: paragraph.join(" ") });
    index = cursor - 1;
  }

  return blocks;
}

export function extractMarkdownHeadings(markdown: string) {
  return parseMarkdownBlocks(markdown).flatMap((block) =>
    block.type === "heading" && block.level < 4
      ? [{ title: block.text, level: block.level as 2 | 3 }]
      : [],
  );
}
