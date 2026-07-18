import { Code, ExternalLink, FolderOpen } from "lucide-react"
import Link from "next/link"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

export function LinkSpecimen() {
  return (
    <section>
      <SectionHeader title="Inline Links" id="links" index="15" eyebrow="primitive" />
      <SpecimenFrame title="Link Treatments" description="본문 링크, 내부 탐색, 외부 링크를 구분하고 hover·focus·visited 상태를 유지합니다.">
        <div className="flex flex-wrap gap-5">
          <a href="#product-patterns" className="link-animated inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-primary visited:text-chart-4 focus-visible:ring-2 focus-visible:ring-ring/50">
            제품 패턴 보기
          </a>
          <Link href="/projects" className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50">
            <FolderOpen className="size-4" aria-hidden="true" />
            프로젝트 아카이브
          </Link>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm font-mono text-xs text-secondary transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <Code className="size-4" aria-hidden="true" />
            API reference
            <ExternalLink className="size-3.5" aria-hidden="true" />
            <span className="sr-only">새 탭에서 열림</span>
          </a>
        </div>
      </SpecimenFrame>
    </section>
  )
}
