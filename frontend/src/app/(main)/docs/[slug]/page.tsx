import type { Metadata } from "next";

import { getCachedDocs } from "@/lib/notion-cache";

import { DocsPageContent } from "../docs-page";

export async function generateStaticParams() {
  try {
    return (await getCachedDocs()).slice(0, 1).map((doc) => ({ slug: doc.slug }));
  } catch (error) {
    console.error("[docs/generateStaticParams]", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const docs = await getCachedDocs();
  const doc = docs.find((candidate) => candidate.slug === slug);

  if (!doc) {
    return { title: "문서를 찾을 수 없음 | LIKELION TUK", robots: { index: false } };
  }

  return {
    title: `${doc.title} | LIKELION TUK`,
    description: doc.summary || `${doc.title} 학습 문서`,
    alternates: {
      canonical: doc === docs[0] ? "/docs" : `/docs/${encodeURIComponent(slug)}`,
    },
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DocsPageContent slug={slug} />;
}
