import { ArrowUpRight } from "lucide-react"

type CatalogItem = {
  name: string
  sectionId: string
  href?: string
  source: string
  note?: string
  status?: string
  usage?: string
  states?: readonly string[]
}

export function ComponentGrid({ items, label = "Catalog" }: { items: readonly CatalogItem[]; label?: string }) {
  return (
    <div className="ds-catalog-list" aria-label={label}>
      {items.map((item) => {
        const href = item.href ?? `#${item.sectionId}`

        return (
          <a
            key={`${item.name}-${item.sectionId}`}
            href={href}
            className="group"
          >
            <div className="ds-catalog-title">
              <div>
                <h3>{item.name}</h3>
                {item.status && <span>{item.status}</span>}
              </div>
              <ArrowUpRight aria-hidden="true" />
            </div>
            <code>{item.source}</code>
            {(item.note || item.usage) && <p>{item.note ?? item.usage}</p>}
            {item.states && (
              <p className="ds-catalog-states">{item.states.join(" · ")}</p>
            )}
          </a>
        )
      })}
    </div>
  )
}
