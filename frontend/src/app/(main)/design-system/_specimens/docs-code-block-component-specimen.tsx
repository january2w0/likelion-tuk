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
        index="P-02"
        title="Docs code block"
        description="문서 본문에서 실제 사용하는 코드 블록입니다. 파일명, 행 번호, 가로 overflow와 복사 피드백을 production source로 검수합니다."
        status="IN USE"
        source="DocsCodeBlock"
        origin="@/components/ui/docs-code-block.tsx"
        contract="파일명 · 코드 · 행 번호 · overflow · 복사 피드백"
        preview={<div className="ds-live-component-stage" data-component="docs-code-block"><DocsCodeBlock filename="project.ts" code={exampleCode} className="w-full max-w-3xl" /></div>}
        code={'import { DocsCodeBlock } from "@/components/ui/docs-code-block"\n\n<DocsCodeBlock filename="project.ts" code={code} />'}
      />
    </section>
  )
}
