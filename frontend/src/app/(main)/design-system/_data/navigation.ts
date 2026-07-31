export type DesignSystemNavigationItem = {
  id: string
  title: string
  href: string
}

export type DesignSystemNavigationGroup = {
  id: string
  label: string
  items: ReadonlyArray<DesignSystemNavigationItem>
}

export const designSystemNavigation = [
  {
    id: "foundations",
    label: "Foundations",
    items: [
      { id: "surface-standard", title: "Surface", href: "/design-system#surface-standard" },
      { id: "color-standard", title: "Color", href: "/design-system#color-standard" },
      { id: "type-standard", title: "Typography", href: "/design-system#type-standard" },
      { id: "space-standard", title: "Spacing", href: "/design-system#space-standard" },
      { id: "layout-standard", title: "Layout", href: "/design-system#layout-standard" },
      { id: "shape-standard", title: "Shape & depth", href: "/design-system#shape-standard" },
    ],
  },
  {
    id: "components",
    label: "Components",
    items: [
      { id: "standard-actions", title: "Button", href: "/design-system#standard-actions" },
      { id: "standard-fields", title: "Input", href: "/design-system#standard-fields" },
      { id: "standard-selection", title: "Tabs", href: "/design-system#standard-selection" },
      { id: "standard-status", title: "Badge", href: "/design-system#standard-status" },
      { id: "standard-feedback", title: "Empty", href: "/design-system#standard-feedback" },
      { id: "standard-links", title: "Link", href: "/design-system#standard-links" },
      { id: "standard-breadcrumb", title: "Breadcrumb", href: "/design-system#standard-breadcrumb" },
      { id: "standard-on-this-page", title: "On this page", href: "/design-system#standard-on-this-page" },
      { id: "standard-data", title: "Table", href: "/design-system#standard-data" },
      { id: "standard-overlay", title: "Alert dialog", href: "/design-system#standard-overlay" },
    ],
  },
  {
    id: "behavior",
    label: "Behavior",
    items: [
      { id: "interaction-standard", title: "Interaction", href: "/design-system#interaction-standard" },
      { id: "access-standard", title: "Accessibility", href: "/design-system#access-standard" },
      { id: "motion-standard", title: "Motion", href: "/design-system#motion-standard" },
      { id: "responsive-standard", title: "Responsive", href: "/design-system#responsive-standard" },
    ],
  },
  {
    id: "patterns",
    label: "Patterns",
    items: [
      { id: "hero-title-component", title: "Hero title", href: "/design-system#hero-title-component" },
      { id: "docs-code-block-component", title: "Code block", href: "/design-system#docs-code-block-component" },
      { id: "auth-dialog-component", title: "Wiki auth gate", href: "/design-system#auth-dialog-component" },
      { id: "story-switcher-component", title: "Story switcher", href: "/design-system#story-switcher-component" },
      { id: "activity-accordion-component", title: "Activity accordion", href: "/design-system#activity-accordion-component" },
      { id: "annual-timeline-component", title: "Annual timeline", href: "/design-system#annual-timeline-component" },
      { id: "project-gallery-component", title: "Project gallery", href: "/design-system#project-gallery-component" },
      { id: "track-grid-component", title: "Track grid", href: "/design-system#track-grid-component" },
    ],
  },
] as const satisfies ReadonlyArray<DesignSystemNavigationGroup>
