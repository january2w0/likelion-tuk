import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { DocsCodeBlock } from "@/components/ui/docs-code-block"

export function ComponentShowcase({
  index,
  title,
  description,
  status,
  source,
  origin,
  contract,
  preview,
  code,
  previewTone = "dark",
  previewLayout = "centered",
}: {
  index: string
  title: string
  description: string
  status: "IN USE" | "EXACT EXTRACTION"
  source: string
  origin: string
  contract: string
  preview: ReactNode
  code: string
  previewTone?: "dark" | "light"
  previewLayout?: "centered" | "wide"
}) {
  return (
    <article className="ds-component-showcase">
      <header className="ds-showcase-heading">
        <div className="ds-showcase-title">
          <div className="ds-showcase-kicker">
            <span>{index}</span>
            <Badge variant={status === "IN USE" ? "positive" : "information"}>{status}</Badge>
          </div>
          <h2>{title}</h2>
          <p>{description}</p>
          <div className="ds-showcase-source">
            <span>Source</span>
            <code>{source}</code>
          </div>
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
            <span className="ds-showcase-code-label">Show code</span>
            <span className="ds-showcase-code-label-open">Hide code</span>
          </summary>
          <div className="ds-showcase-code">
            <DocsCodeBlock filename="usage.tsx" code={code} />
          </div>
        </details>
      </div>

      <dl className="ds-showcase-contract">
        <div>
          <dt>Origin</dt>
          <dd><code>{origin}</code></dd>
        </div>
        <div>
          <dt>Boundary</dt>
          <dd>{contract}</dd>
        </div>
      </dl>
    </article>
  )
}
