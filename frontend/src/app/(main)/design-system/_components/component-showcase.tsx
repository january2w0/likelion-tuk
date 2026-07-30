import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"

import { DocsCodeBlock } from "@/components/ui/docs-code-block"

export function ComponentShowcase({
  title,
  preview,
  code,
  previewTone = "dark",
  previewLayout = "centered",
}: {
  title: string
  preview: ReactNode
  code: string
  previewTone?: "dark" | "light"
  previewLayout?: "centered" | "wide"
}) {
  return (
    <article className="ds-component-showcase">
      <header className="ds-showcase-heading">
        <div className="ds-showcase-title">
          <h3>{title}</h3>
        </div>
      </header>

      <div className="ds-showcase-frame">
        <div
          className="ds-showcase-preview"
          data-layout={previewLayout}
          data-tone={previewTone}
        >
          {preview}
        </div>

        <details className="ds-showcase-disclosure">
          <summary>
            <ChevronRight aria-hidden="true" />
            <span className="ds-showcase-code-label">코드 보기</span>
            <span className="ds-showcase-code-label-open">코드 닫기</span>
          </summary>
          <div className="ds-showcase-code">
            <DocsCodeBlock filename="usage.tsx" code={code} />
          </div>
        </details>
      </div>
    </article>
  )
}
