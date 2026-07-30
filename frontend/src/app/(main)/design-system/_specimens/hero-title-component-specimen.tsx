import { HeroTitle } from "@/components/home/hero-title"

import { ComponentShowcase } from "../_components/component-showcase"

export function HeroTitleComponentSpecimen() {
  return (
    <section id="hero-title-component">
      <ComponentShowcase
        title="Hero title"
        preview={<div className="ds-live-component-stage" data-component="hero-title"><HeroTitle /></div>}
        code={'import { HeroTitle } from "@/components/home/hero-title"\n\n<HeroTitle />'}
      />
    </section>
  )
}
