export function SectionHeader({
  title,
  id,
  index,
  eyebrow,
}: {
  title: string
  id: string
  index: string
  eyebrow: string
}) {
  return (
    <header
      id={id}
      data-section-index={index}
      data-section-group={eyebrow}
      className="ds-section-heading"
    >
      <span>{index} · {eyebrow}</span>
      <h2>{title}</h2>
    </header>
  )
}
