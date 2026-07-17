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
  return (
    <div id={id} className="mb-5 grid scroll-mt-28 gap-3 border-t border-border pt-7 sm:grid-cols-[88px_1fr]">
      {(index || eyebrow) && (
        <div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1">
          {index && (
            <span className="font-mono text-[11px] font-semibold text-secondary">
              {index}
            </span>
          )}
          {eyebrow && <span className="font-mono text-[10px] font-medium uppercase text-muted-foreground">{eyebrow}</span>}
        </div>
      )}
      <div className="min-w-0">
        <h2 className="text-[1.45rem] font-semibold leading-tight text-foreground text-balance">{title}</h2>
      </div>
    </div>
  )
}
