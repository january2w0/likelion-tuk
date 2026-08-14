"use client"

import { Highlight, Prism, themes } from "prism-react-renderer"

import { DocsCodeCopyButton } from "@/components/ui/docs-code-copy-button"
import { cn } from "@/lib/utils"

globalThis.Prism = Prism
// prism-react-renderer requires this synchronous load for custom grammars.
// eslint-disable-next-line @typescript-eslint/no-require-imports
require("prismjs/components/prism-java")

const prismLanguageByName: Record<string, string> = {
  bash: "bash",
  css: "css",
  html: "markup",
  java: "java",
  javascript: "javascript",
  js: "javascript",
  json: "json",
  jsx: "jsx",
  plain: "plain",
  "plain text": "plain",
  py: "python",
  python: "python",
  sh: "bash",
  shell: "bash",
  ts: "typescript",
  typescript: "typescript",
  tsx: "tsx",
  text: "plain",
}

const languageLabelByName: Record<string, string> = {
  css: "CSS",
  html: "HTML",
  javascript: "JavaScript",
  js: "JavaScript",
  json: "JSON",
  jsx: "JSX",
  plain: "Plain text",
  "plain text": "Plain text",
  py: "Python",
  sh: "Shell",
  shell: "Shell",
  sql: "SQL",
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  text: "Plain text",
  yaml: "YAML",
}

type DocsCodeBlockProps = {
  code: string
  language: string
  className?: string
}

export function DocsCodeBlock({ code, language, className }: DocsCodeBlockProps) {
  const normalizedLanguage = language.trim().toLowerCase() || "plain text"
  const prismLanguage = prismLanguageByName[normalizedLanguage] ?? "plain"
  const languageLabel = languageLabelByName[normalizedLanguage]
    ?? normalizedLanguage.charAt(0).toUpperCase() + normalizedLanguage.slice(1)

  return (
    <div
      data-surface="workbench"
      className={cn(
        "group overflow-hidden rounded-[var(--sys-radius-workbench)] border border-[color-mix(in_oklab,var(--sys-rule-inverse)_58%,transparent)] bg-background text-foreground",
        className,
      )}
    >
      <div className="flex min-h-11 items-center justify-between gap-3 border-b border-[color-mix(in_oklab,var(--sys-rule-inverse)_58%,transparent)] px-3 py-1 sm:px-4">
        <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">
          {languageLabel}
        </span>
        <DocsCodeCopyButton code={code} />
      </div>
      <pre
        className="overflow-x-auto overscroll-x-contain p-4 font-mono [font-size:var(--sys-type-code-size)] [font-weight:var(--sys-type-code-weight)] [letter-spacing:var(--sys-type-code-tracking)] [line-height:var(--sys-type-code-leading)] outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
        role="region"
        tabIndex={0}
        aria-label={`${languageLabel} 코드 가로 스크롤 영역`}
      >
        <Highlight theme={themes.vsDark} code={code} language={prismLanguage}>
          {({ tokens, getTokenProps }) => (
            <code className="block min-w-max text-muted-foreground">
              {tokens.map((line, index) => (
                <span className="flex" key={index}>
                  <span aria-hidden="true" className="inline-block w-8 shrink-0 pr-4 text-right text-muted-foreground/60 select-none">
                    {index + 1}
                  </span>
                  <span>
                    {line.map((token, tokenIndex) => (
                      <span {...getTokenProps({ token })} key={tokenIndex} />
                    ))}
                  </span>
                </span>
              ))}
            </code>
          )}
        </Highlight>
      </pre>
    </div>
  )
}
