import type { Metadata } from "next"
import type { ReactNode } from "react"

import "./preview.css"

export const metadata: Metadata = {
  title: "Design system preview",
  robots: {
    index: false,
    follow: false,
  },
}

export default function DesignSystemPreviewLayout({ children }: { children: ReactNode }) {
  return children
}
