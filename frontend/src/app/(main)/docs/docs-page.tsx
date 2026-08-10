import { notFound } from "next/navigation";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  type NotionDocMeta,
} from "@/lib/notion";
import { getCachedDocMarkdown, getCachedDocs } from "@/lib/notion-cache";

import { DocsClient } from "./docs-client";

export async function DocsPageContent({ slug }: { slug?: string }) {
  let docs: NotionDocMeta[] = [];
  let loadFailed = false;

  try {
    docs = await getCachedDocs();
  } catch (error) {
    console.error("[docs]", error);
    loadFailed = true;
  }

  if (loadFailed || !docs.length) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-[var(--sys-gutter)] py-28 text-foreground">
        <Empty className="max-w-lg border border-border bg-muted">
          <EmptyHeader>
            <EmptyTitle>{loadFailed ? "문서를 불러오지 못했습니다" : "등록된 문서가 없습니다"}</EmptyTitle>
            <EmptyDescription>
              {loadFailed
                ? "Notion 연결과 데이터베이스 접근 권한을 확인해 주세요."
                : "Notion 문서 DB에 공개 문서를 등록하면 이곳에 표시됩니다."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    );
  }

  const selectedSlug = slug ?? docs[0].slug;
  const selectedDoc = docs.find((doc) => doc.slug === selectedSlug);
  if (!selectedDoc) notFound();

  let markdown = "";
  try {
    markdown = await getCachedDocMarkdown(selectedDoc.id);
  } catch (error) {
    console.error("[docs:markdown]", error);
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-[var(--sys-gutter)] py-28 text-foreground">
        <Empty className="max-w-lg border border-border bg-muted">
          <EmptyHeader>
            <EmptyTitle>문서를 불러오지 못했습니다</EmptyTitle>
            <EmptyDescription>
              Notion 연결과 페이지 접근 권한을 확인해 주세요.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    );
  }

  return (
    <DocsClient
      key={selectedSlug}
      initialDocs={docs as [NotionDocMeta, ...NotionDocMeta[]]}
      initialDoc={{ ...selectedDoc, markdown }}
      initialSlug={selectedSlug}
    />
  );
}
