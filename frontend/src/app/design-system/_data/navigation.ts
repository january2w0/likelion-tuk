export type DesignSystemNavigationGroup = {
  id: string
  label: string
  items: ReadonlyArray<{
    id: string
    title: string
  }>
}

export const designSystemNavigation = [
  {
    id: "foundations",
    label: "Foundations",
    items: [
      { id: "surface-standard", title: "Surface" },
      { id: "color-standard", title: "Color" },
      { id: "type-standard", title: "Typography" },
      { id: "space-standard", title: "Spacing" },
      { id: "layout-standard", title: "Layout" },
      { id: "shape-standard", title: "Shape & depth" },
    ],
  },
  {
    id: "components",
    label: "Components",
    items: [
      { id: "standard-actions", title: "Button" },
      { id: "standard-fields", title: "Input" },
      { id: "standard-selection", title: "Tabs" },
      { id: "standard-status", title: "Badge" },
      { id: "standard-feedback", title: "Empty" },
      { id: "standard-links", title: "Link" },
      { id: "standard-breadcrumb", title: "Breadcrumb" },
      { id: "standard-on-this-page", title: "On this page" },
      { id: "standard-data", title: "Table" },
      { id: "standard-overlay", title: "Alert dialog" },
      { id: "docs-code-block-component", title: "Code block" },
    ],
  },
  {
    id: "behavior",
    label: "Behavior",
    items: [
      { id: "interaction-standard", title: "Interaction" },
      { id: "access-standard", title: "Accessibility" },
      { id: "motion-standard", title: "Motion" },
      { id: "responsive-standard", title: "Responsive" },
    ],
  },
] as const satisfies ReadonlyArray<DesignSystemNavigationGroup>
