import type { ReactNode } from "react"
import { ArrowLeft } from "lucide-react"

import { LinkButton } from "./link-button"

type DesignSystemSection = {
  id: string
  label: string
  index: string
  group: string
}

const groupLabel: Record<string, string> = {
  InUse: "Production source",
  Exact: "Home exact extraction",
}

function getGroups(sections: readonly DesignSystemSection[]) {
  return Array.from(new Set(sections.map((section) => section.group))).map((group) => ({
    id: group.toLowerCase(),
    label: groupLabel[group] ?? group,
    sections: sections.filter((section) => section.group === group),
  }))
}

export function DesignSystemShell({
  children,
  sections,
}: {
  children: ReactNode
  sections: readonly DesignSystemSection[]
}) {
  const groups = getGroups(sections)

  return (
    <div className="ds-scope ds-page-bg min-h-screen overflow-x-clip pt-16 pb-24">
      <a href="#design-system-content" className="ds-skip-link">
        컴포넌트 본문으로 건너뛰기
      </a>

      <div className="ds-lab-frame">
        <div className="ds-lab-layout">
          <aside className="ds-lab-sidebar">
            <div className="ds-lab-sidebar-inner">
              <div className="ds-lab-sidebar-brand">
                <div>
                  <p>COMPONENT LAB</p>
                  <span>{String(sections.length).padStart(2, "0")} LIVE SPECIMENS</span>
                </div>
                <LinkButton href="/design-system" variant="outline" size="sm">
                  <ArrowLeft data-icon="inline-start" aria-hidden="true" />
                  Core
                </LinkButton>
              </div>

              <nav aria-label="Lab 컴포넌트 목차">
                {groups.map((group) => (
                  <section key={group.id}>
                    <header>
                      <h2>{group.label}</h2>
                      <span>{String(group.sections.length).padStart(2, "0")}</span>
                    </header>
                    <ol>
                      {group.sections.map((section) => (
                        <li key={section.id}>
                          <a href={`#${section.id}`}>
                            <span>{section.index}</span>
                            {section.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </section>
                ))}
              </nav>

              <div className="ds-lab-authority">
                <span>EXHIBITION CONTRACT</span>
                <p>Preview · Code · Origin · Boundary</p>
              </div>
            </div>
          </aside>

          <main id="design-system-content" className="ds-lab-main">
            <header className="ds-lab-header">
              <div className="ds-lab-header-meta">
                <p className="ds-system-label">DESIGN SYSTEM / LAB</p>
                <span>LIVE SOURCE ONLY</span>
              </div>
              <h1>Component Lab</h1>
              <p>
                실제 source와 동일한 CSS 경계의 컴포넌트만 전시합니다.
                Preview와 Code, 출처와 사용 경계를 한 단위에서 검증합니다.
              </p>
            </header>

            <div className="ds-content">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
