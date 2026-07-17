import { Code, ExternalLink, FolderOpen } from "lucide-react"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

export function LinkSpecimen() {
  return (
    <section>
      <SectionHeader title="Inline Links" id="links" index="15" eyebrow="primitive" />
      <SpecimenFrame title="Link Treatments" description="본문 링크, 카드 링크, 외부 링크를 같은 motion token으로 맞춥니다.">
        <div className="flex flex-wrap gap-5">
          <a href="#" className="link-animated inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            커리큘럼 보기
            <ExternalLink className="size-4" />
          </a>
          <a href="#" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
            <FolderOpen className="size-4" />
            프로젝트 아카이브
          </a>
          <a href="#" className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary transition-colors hover:text-primary">
            <Code className="size-4" />
            API reference
          </a>
        </div>
      </SpecimenFrame>
    </section>
  )
}
