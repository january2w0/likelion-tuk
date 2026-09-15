function tableCell(value: string) {
  return value
    .replace(/<br\s*\/?\s*>/gi, "<br>")
    .replace(/\s*\n\s*/g, " ")
    .trim()
    .replace(/(?<!\\)\|/g, "\\|");
}

export function normalizeNotionMarkdown(markdown: string) {
  const normalizedInlineHtml = markdown
    .replace(/<\/?span\b[^>]*>/gi, "")
    .replace(/<br\s*\/?\s*>/gi, "\n");

  return normalizedInlineHtml.replace(
    /<table\b([^>]*)>([\s\S]*?)<\/table>/gi,
    (source, attributes: string, body: string) => {
      const rows = [...body.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
        .map((row) => [...row[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)]
          .map((cell) => tableCell(cell[1])))
        .filter((row) => row.length > 0);

      if (!rows.length) return source;

      const hasHeader = /header-row\s*=\s*["']true["']/i.test(attributes);
      const headers = hasHeader
        ? rows.shift() ?? []
        : rows[0].map((_, index) => `열 ${index + 1}`);

      return [
        `| ${headers.join(" | ")} |`,
        `| ${headers.map(() => "---").join(" | ")} |`,
        ...rows.map((row) => `| ${headers.map((_, index) => row[index] ?? "").join(" | ")} |`),
      ].join("\n");
    },
  );
}
