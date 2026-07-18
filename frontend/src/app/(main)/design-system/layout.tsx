import type { Metadata } from "next"

import "./design-system.css"

export const metadata: Metadata = {
  title: "디자인 시스템 | LIKELION TUK",
  description: "멋쟁이사자처럼 한국공학대학교 디자인 시스템 토큰 및 컴포넌트 카탈로그",
}

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
