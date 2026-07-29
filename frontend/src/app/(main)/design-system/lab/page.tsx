import type { Metadata } from "next"

import { DesignSystemShell } from "../_components/design-system-shell"
import { labDesignSystemSections } from "../_data/foundations"
import { AuthDialogComponentSpecimen } from "../_specimens/auth-dialog-component-specimen"
import {
  ActivityAccordionComponentSpecimen,
  AnnualTimelineComponentSpecimen,
  ProjectGalleryComponentSpecimen,
  StorySwitcherComponentSpecimen,
  TrackGridComponentSpecimen,
} from "../_specimens/component-unit-specimens"
import { DocsCodeBlockComponentSpecimen } from "../_specimens/docs-code-block-component-specimen"
import { HeroTitleComponentSpecimen } from "../_specimens/hero-title-component-specimen"

export const metadata: Metadata = {
  title: "디자인 랩 | LIKELION TUK",
  description: "실제 사용 중이거나 도입 예정인 독립 컴포넌트를 검증하는 LIKELION TUK 디자인 랩",
}

export default function DesignSystemLabPage() {
  return (
    <DesignSystemShell sections={labDesignSystemSections}>
      <HeroTitleComponentSpecimen />
      <DocsCodeBlockComponentSpecimen />
      <AuthDialogComponentSpecimen />
      <StorySwitcherComponentSpecimen />
      <ActivityAccordionComponentSpecimen />
      <AnnualTimelineComponentSpecimen />
      <ProjectGalleryComponentSpecimen />
      <TrackGridComponentSpecimen />
    </DesignSystemShell>
  )
}
