import { HeroTitle } from "@/components/home/hero-title"

import { ComponentShowcase } from "../_components/component-showcase"

export function HeroTitleComponentSpecimen() {
  return (
    <section id="hero-title-component">
      <ComponentShowcase
        index="P-01"
        title="Hero title"
        description="HeroSection이 직접 import하는 실제 시그니처 타이틀입니다. 별도 preview 구현 없이 production export와 타이핑 로직을 그대로 렌더링합니다."
        status="IN USE"
        source="HeroTitle"
        origin="@/components/home/hero-title.tsx"
        contract="타이핑 문구 · 세 줄 타이틀 · reduced-motion 상태"
        preview={<div className="ds-live-component-stage" data-component="hero-title"><HeroTitle /></div>}
        code={'import { HeroTitle } from "@/components/home/hero-title"\n\n<HeroTitle />'}
      />
    </section>
  )
}
