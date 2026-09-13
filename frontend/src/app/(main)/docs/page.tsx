import type { Metadata } from "next";

import { DocsPageContent } from "./docs-page";

export const metadata: Metadata = {
  title: "학습 문서 | LIKELION TUK",
  description: "기획, 디자인, 프론트엔드와 백엔드 학습에 사용하는 LIKELION TUK 문서를 확인하세요.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return <DocsPageContent />;
}
