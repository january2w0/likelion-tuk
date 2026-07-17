import { ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"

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
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((item) => {
        const href = item.href ?? `#${item.sectionId}`

        return (
          <a
            key={`${item.name}-${item.sectionId}`}
            href={href}
            className="group min-w-0 rounded-lg border border-border bg-card p-4 transition-[border-color,background-color] duration-[var(--duration-fast)] ease-[var(--ease-default)] hover:border-primary/30 focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="eyebrow mb-2">{label}</p>
                <h3 className="text-base font-semibold text-foreground group-hover:text-primary">{item.name}</h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {item.status && <Badge className="rounded-md border border-secondary/30 bg-secondary/70 text-[10px] font-semibold text-secondary-foreground dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary">{item.status}</Badge>}
                <span className="flex size-7 items-center justify-center rounded border border-border bg-muted text-muted-foreground transition-colors group-hover:border-primary/25 group-hover:text-primary">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
            </div>
            <p className="mb-3 break-all rounded border border-border bg-muted/70 px-2.5 py-2 font-mono text-[11px] text-muted-foreground">{item.source}</p>
            {(item.note || item.usage) && <p className="text-sm leading-6 text-muted-foreground text-pretty">{item.note ?? item.usage}</p>}
            {item.states && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.states.map((state) => (
                  <Badge key={state} variant="outline" className="ds-token-badge rounded-md font-mono text-[10px]">
                    {state}
                  </Badge>
                ))}
              </div>
            )}
          </a>
        )
      })}
    </div>
  )
}
