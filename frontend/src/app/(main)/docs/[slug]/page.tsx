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

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DocsPageContent slug={slug} />;
}
