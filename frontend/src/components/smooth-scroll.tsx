"use client"

import { ReactLenis } from "lenis/react"
import type { ReactNode } from "react"

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ anchors: true, stopInertiaOnNavigate: true }}>
      {children}
    </ReactLenis>
  )
}
