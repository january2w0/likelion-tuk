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
      <p className="font-normal [font-family:var(--font-body)] [font-size:var(--sys-type-meta-size)] [letter-spacing:var(--sys-type-meta-tracking)] [line-height:var(--sys-type-meta-leading)] text-muted-foreground/60">
        {title}
      </p>
      <ol className="relative mt-3 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-border before:content-['']">
        {items.map((item) => {
          const active = activeId === item.id

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                data-level={item.level ?? 2}
                className={cn(
                  "relative block cursor-pointer py-[.34rem] pr-2 pl-[.8rem] font-normal [font-family:var(--font-body)] [font-size:var(--sys-type-meta-size)] [letter-spacing:var(--sys-type-meta-tracking)] [line-height:var(--sys-type-meta-leading)] text-muted-foreground/70 outline-none transition-colors duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] before:absolute before:inset-y-[.12rem] before:left-0 before:w-px before:bg-transparent before:content-[''] hover:text-foreground/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  item.level === 3 && "pl-5",
                  active && "font-medium text-foreground before:bg-primary",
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
