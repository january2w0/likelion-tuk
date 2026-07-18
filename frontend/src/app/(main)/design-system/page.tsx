import { DesignSystemShell } from "./_components/design-system-shell"
import { AvatarSpecimen } from "./_specimens/avatar-specimen"
import { ButtonSpecimen } from "./_specimens/button-specimen"
import { CardSpecimen } from "./_specimens/card-specimen"
import { ControlSpecimen } from "./_specimens/control-specimen"
import { CoreStatesSpecimen } from "./_specimens/core-states-specimen"
import { EmptyStateSpecimen } from "./_specimens/empty-state-specimen"
import { FoundationSpecimen } from "./_specimens/foundation-specimen"
import { GovernanceSpecimen } from "./_specimens/governance-specimen"
import { LinkSpecimen } from "./_specimens/link-specimen"
import { NavigationSpecimen } from "./_specimens/navigation-specimen"
import { PatternStandardsSpecimen } from "./_specimens/pattern-standards-specimen"
import { ProductPatternsSpecimen } from "./_specimens/product-patterns-specimen"
import { BrandSystemSpecimen } from "./_specimens/system-foundations-specimen"

export default function DesignSystemPage() {
  return (
    <DesignSystemShell>
      <BrandSystemSpecimen />
      <FoundationSpecimen />
      <ButtonSpecimen />
      <ControlSpecimen />
      <CardSpecimen />
      <NavigationSpecimen />
      <AvatarSpecimen />
      <EmptyStateSpecimen />
      <LinkSpecimen />
      <CoreStatesSpecimen />
      <ProductPatternsSpecimen />
      <PatternStandardsSpecimen />
      <GovernanceSpecimen />
    </DesignSystemShell>
  )
}
