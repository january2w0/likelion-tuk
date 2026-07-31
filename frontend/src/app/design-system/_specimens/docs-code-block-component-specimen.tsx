import { ChevronRight } from "lucide-react"

import { DocsCodeBlock } from "@/components/ui/docs-code-block"

const exampleCode = `export const project = {
  name: "StudyMate",
  status: "published",
  stack: ["Next.js", "TypeScript"],
}`

export function DocsCodeBlockComponentSpecimen() {
  return (
    <section id="docs-code-block-component">
      <article className="ds-component-showcase">
        <header className="ds-showcase-heading">
          <h3>Docs code block</h3>
        </header>
        <div className="ds-showcase-frame">
          <div className="ds-showcase-preview" data-surface="workbench">
            <DocsCodeBlock filename="project.ts" code={exampleCode} className="w-full max-w-3xl" />
          </div>
          <details className="ds-showcase-disclosure" data-surface="stage">
            <summary>
              <ChevronRight aria-hidden="true" />
              <span className="ds-showcase-code-label">코드 보기</span>
              <span className="ds-showcase-code-label-open">코드 닫기</span>
            </summary>
            <div className="ds-showcase-code">
              <DocsCodeBlock
                filename="usage.tsx"
                code={'import { DocsCodeBlock } from "@/components/ui/docs-code-block"\n\n<DocsCodeBlock filename="project.ts" code={code} />'}
              />
            </div>
          </details>
        </div>
      </article>
    </section>
  )
}
