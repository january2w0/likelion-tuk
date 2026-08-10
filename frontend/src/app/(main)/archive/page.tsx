import { Suspense } from "react";

import { ArchiveClient } from "./archive-client";

import { auth } from "@/auth";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  getEditableSessionDrafts,
  getMemberByEmail,
  type NotionActivity,
  type NotionSession,
} from "@/lib/notion";
import { getCachedActivities, getCachedSessions } from "@/lib/notion-cache";

export default function ArchivePage() {
  return (
    <Suspense fallback={<main data-surface="sheet" className="min-h-screen bg-background" />}>
      <ArchivePageContent />
    </Suspense>
  );
}

async function ArchivePageContent() {
  let sessions: NotionSession[] = [];
  let activities: NotionActivity[] = [];
  let loadFailed = false;
  const login = await auth();
  const email = login?.user?.email;
  const member = email ? await getMemberByEmail(email).catch(() => null) : null;

  try {
    [sessions, activities] = await Promise.all([
      getCachedSessions(),
      getCachedActivities(),
    ]);
    if (member?.isActive) {
      sessions = [
        ...await getEditableSessionDrafts(member.notionPageId, member.isExecutive),
        ...sessions,
      ];
    }
  } catch (error) {
    console.error("[archive]", error);
    loadFailed = true;
  }

  if (loadFailed || (!sessions.length && !activities.length)) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-[var(--sys-gutter)] py-28 text-foreground">
        <Empty className="max-w-lg border border-border bg-muted">
          <EmptyHeader>
            <EmptyTitle>{loadFailed ? "아카이브를 불러오지 못했습니다" : "등록된 아카이브가 없습니다"}</EmptyTitle>
            <EmptyDescription>
              {loadFailed
                ? "Notion 연결과 데이터베이스 접근 권한을 확인해 주세요."
                : "Notion 세션 또는 활동 기록 DB에 공개 항목을 등록해 주세요."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    );
  }

  return (
    <ArchiveClient
      initialSessions={sessions}
      initialActivities={activities}
      currentMember={member?.isActive ? { name: member.name } : null}
    />
  );
}
