"use client"

import { useEffect, useState } from "react"

import styles from "../design-system-v2.module.css"

type DesignSystemGroup = {
  id: string
  label: string
  items: ReadonlyArray<readonly [string, string]>
}

const VIEWPORT_MARKER = 160

export function DesignSystemRail({
  groups,
}: {
  groups: ReadonlyArray<DesignSystemGroup>
}) {
  const idsKey = groups
    .flatMap((group) => [group.id, ...group.items.map(([id]) => id)])
    .join("|")
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "")

  useEffect(() => {
    const targets = idsKey
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null)
    let animationFrame = 0

    const syncActiveId = () => {
      let nextId = targets[0]?.id ?? ""

      for (const target of targets) {
        const bounds = target.getBoundingClientRect()

        if (bounds.top <= VIEWPORT_MARKER && bounds.bottom > VIEWPORT_MARKER) {
          nextId = target.id
        }
      }

      setActiveId((currentId) => currentId === nextId ? currentId : nextId)
    }

    const scheduleSync = () => {
      if (animationFrame !== 0) return

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0
        syncActiveId()
      })
    }

    syncActiveId()
    window.addEventListener("scroll", scheduleSync, { passive: true })
    window.addEventListener("resize", scheduleSync)
    window.addEventListener("hashchange", scheduleSync)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("scroll", scheduleSync)
      window.removeEventListener("resize", scheduleSync)
      window.removeEventListener("hashchange", scheduleSync)
    }
  }, [idsKey])

  return (
    <aside className={styles.rail} aria-label="디자인 시스템 목차">
      <div className={styles.railInner}>
        <p>REFERENCE / 2026</p>
        <nav>
          <ol className={styles.railGroups}>
            {groups.map((group, index) => {
              const groupIsActive = activeId === group.id
                || group.items.some(([id]) => id === activeId)

              return (
                <li key={group.id} className={styles.railGroup}>
                  <a
                    href={`#${group.id}`}
                    className={styles.railGroupLink}
                    data-active={groupIsActive ? "true" : undefined}
                    aria-current={activeId === group.id ? "location" : undefined}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {group.label}
                  </a>
                  <ol className={styles.railSubnav} aria-label={`${group.label} 세부 목차`}>
                    {group.items.map(([id, label]) => (
                      <li key={id}>
                        <a
                          href={`#${id}`}
                          data-active={activeId === id ? "true" : undefined}
                          aria-current={activeId === id ? "location" : undefined}
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </li>
              )
            })}
          </ol>
        </nav>
        <div className={styles.authorityNote}>
          <span>Single source</span>
          <code translate="no">frontend/tokens.css</code>
          <p>문서의 값과 공용 UI가 같은 CSS variable을 사용합니다.</p>
        </div>
      </div>
    </aside>
  )
}
