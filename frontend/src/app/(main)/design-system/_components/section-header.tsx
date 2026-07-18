import {
  designSystemSections,
  sectionGuidance,
} from "../_data/foundations"

export function SectionHeader({
  title,
  id,
  index,
  eyebrow,
}: {
  title: string
  id: string
  index?: string
  eyebrow?: string
}) {
  const section = designSystemSections.find((item) => item.id === id)
  const resolvedTitle = section?.title ?? title

  return (
    <header
      id={id}
      data-section-index={index}
      data-section-group={eyebrow}
      className="ds-section-heading scroll-mt-28"
    >
      <h2>{resolvedTitle}</h2>
      {sectionGuidance[id] && <p>{sectionGuidance[id]}</p>}
    </header>
  )
}
