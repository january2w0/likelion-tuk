import type { ComponentProps, MouseEvent, ReactNode } from "react"

import { cn } from "@/lib/utils"

export type OnThisPageItem = {
  id: string
  label: ReactNode
  level?: 2 | 3
}

type OnThisPageProps = ComponentProps<"nav"> & {
  items: ReadonlyArray<OnThisPageItem>
  activeId?: string
  title?: string
  onItemSelect?: (id: string) => void
}

function OnThisPage({
  items,
  activeId,
  title = "On this page",
  onItemSelect,
  className,
  ...props
}: OnThisPageProps) {
  const selectItem = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (
      !onItemSelect
      || event.button !== 0
      || event.metaKey
      || event.ctrlKey
      || event.shiftKey
      || event.altKey
    ) return
    event.preventDefault()
    onItemSelect(id)
  }

  return (
    <nav
      aria-label={title}
      data-slot="on-this-page"
      className={cn("min-w-0", className)}
      {...props}
    >
      <p className="[font-family:var(--font-body)] [font-size:var(--sys-type-meta-size)] [font-weight:var(--sys-type-meta-weight)] [letter-spacing:var(--sys-type-meta-tracking)] [line-height:var(--sys-type-meta-leading)] text-muted-foreground/60 uppercase">
        {title}
      </p>
      <ol className="mt-4">
        {items.map((item) => {
          const active = activeId === item.id

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                data-level={item.level ?? 2}
                className={cn(
                  "relative block cursor-pointer py-[.42rem] pr-2 pl-[.8rem] [font-family:var(--font-body)] [font-size:var(--sys-type-meta-size)] [font-weight:var(--sys-type-meta-weight)] [letter-spacing:var(--sys-type-meta-tracking)] [line-height:var(--sys-type-meta-leading)] text-muted-foreground/70 outline-none transition-colors duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] before:absolute before:top-[.55rem] before:bottom-[.55rem] before:left-0 before:w-px before:bg-transparent before:content-[''] hover:text-foreground/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  item.level === 3 && "pl-5",
                  active && "text-foreground before:bg-primary",
                )}
                onClick={onItemSelect ? (event) => selectItem(event, item.id) : undefined}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export { OnThisPage }
