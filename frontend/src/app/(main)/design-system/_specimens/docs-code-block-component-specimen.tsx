import { DocsCodeBlock } from "@/components/ui/docs-code-block"

import { ComponentShowcase } from "../_components/component-showcase"

const exampleCode = `export const project = {
  name: "StudyMate",
  status: "published",
  stack: ["Next.js", "TypeScript"],
}`

export function DocsCodeBlockComponentSpecimen() {
  return (
    <section id="docs-code-block-component">
      <ComponentShowcase
        title="Docs code block"
        preview={<div className="ds-live-component-stage" data-component="docs-code-block"><DocsCodeBlock filename="project.ts" code={exampleCode} className="w-full max-w-3xl" /></div>}
        code={'import { DocsCodeBlock } from "@/components/ui/docs-code-block"\n\n<DocsCodeBlock filename="project.ts" code={code} />'}
      />
    </section>
  )
}
