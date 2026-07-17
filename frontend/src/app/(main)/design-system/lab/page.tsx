import type { Metadata } from "next"

import { DesignSystemShell } from "../_components/design-system-shell"
import { labDesignSystemSections } from "../_data/foundations"
import { ArchivePatternSpecimen } from "../_specimens/archive-pattern-specimen"
import { BrandSurfaceLabSpecimen } from "../_specimens/brand-surface-lab-specimen"
import { CompositePatternSpecimen } from "../_specimens/composite-pattern-specimen"
import { DashboardCardSpecimen } from "../_specimens/dashboard-card-specimen"
import { DetailLayoutSpecimen } from "../_specimens/detail-layout-specimen"
import { DocsPatternSpecimen } from "../_specimens/docs-pattern-specimen"
import { HomePatternSpecimen } from "../_specimens/home-pattern-specimen"
import { MemberCardSpecimen } from "../_specimens/member-card-specimen"
import { MotionDemoSpecimen } from "../_specimens/motion-demo-specimen"
import { ProjectCardSpecimen } from "../_specimens/project-card-specimen"
import { WikiPatternSpecimen } from "../_specimens/wiki-pattern-specimen"

export const metadata: Metadata = {
  title: "디자인 랩 | LIKELION TUK",
  description: "LIKELION TUK 디자인 시스템 후보 및 실험 패턴 격리 공간",
}

export default function DesignSystemLabPage() {
  return (
    <DesignSystemShell mode="lab" sections={labDesignSystemSections}>
      <MotionDemoSpecimen />
      <HomePatternSpecimen />
      <BrandSurfaceLabSpecimen />
      <ProjectCardSpecimen />
      <MemberCardSpecimen />
      <DashboardCardSpecimen />
      <ArchivePatternSpecimen />
      <DetailLayoutSpecimen />
      <DocsPatternSpecimen />
      <WikiPatternSpecimen />
      <CompositePatternSpecimen />
    </DesignSystemShell>
  )
}
