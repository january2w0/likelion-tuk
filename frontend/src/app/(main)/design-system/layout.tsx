import type { Metadata } from "next"
import type { ReactNode } from "react"

import "./design-system.css"

export const metadata: Metadata = {
  title: "디자인 시스템 | LIKELION TUK",
  description: "메인·문서·위키에 공통으로 적용하는 LIKELION TUK의 토큰, 컴포넌트, 페이지 문법",
}

export default function DesignSystemLayout({
  children,
}: {
  children: ReactNode
}) {
  return children
}
