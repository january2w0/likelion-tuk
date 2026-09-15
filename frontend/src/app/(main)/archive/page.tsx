import type { Metadata } from "next";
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
import {
  getCachedActivities,
  getCachedSessions,
  getCachedSessionTagOptions,
} from "@/lib/notion-cache";

export const metadata: Metadata = {
  title: "활동 아카이브 | LIKELION TUK",
  description: "멋쟁이사자처럼 한국공학대학교의 세션, 스터디와 활동 기록을 확인하세요.",
  alternates: { canonical: "/archive" },
};

export default async function ArchivePage() {
  let sessions: NotionSession[] = [];
  let activities: NotionActivity[] = [];
  let availableTags: string[] = [];
  let loadFailed = false;

  try {
    [sessions, activities, availableTags] = await Promise.all([
      getCachedSessions(),
      getCachedActivities(),
      getCachedSessionTagOptions().catch((error) => {
        console.error("[archive:tag-options]", error);
        return [];
      }),
    ]);
  } catch (error) {
    console.error("[archive]", error);
    loadFailed = true;
  }

  if (loadFailed || (!sessions.length && !activities.length)) {
    return <ArchiveEmptyState loadFailed={loadFailed} />;
  }

  return (
    <Suspense
      fallback={(
        <ArchiveClient
          initialSessions={sessions}
          initialActivities={activities}
          availableTags={availableTags}
          currentMember={null}
        />
      )}
    >
      <PersonalizedArchive
        sessions={sessions}
        activities={activities}
        availableTags={availableTags}
      />
    </Suspense>
  );
}

async function PersonalizedArchive({
  sessions,
  activities,
  availableTags,
}: {
  sessions: NotionSession[];
  activities: NotionActivity[];
  availableTags: string[];
}) {
  const login = await auth();
  const email = login?.user?.email;
  const member = email ? await getMemberByEmail(email).catch(() => null) : null;

  if (!member?.isActive) {
    return (
      <ArchiveClient
        initialSessions={sessions}
        initialActivities={activities}
        availableTags={availableTags}
        currentMember={null}
      />
    );
  }

  let editableSessions: NotionSession[] = [];

  try {
    editableSessions = await getEditableSessionDrafts(
      member.notionPageId,
      member.isExecutive,
    );
  } catch (error) {
    console.error("[archive:drafts]", error);
  }

  return (
    <ArchiveClient
      initialSessions={[
        ...editableSessions,
        ...sessions.filter(
          (session) => !editableSessions.some((draft) => draft.id === session.id),
        ),
      ]}
      initialActivities={activities}
      availableTags={availableTags}
      currentMember={{ name: member.name }}
    />
  );
}

function ArchiveEmptyState({ loadFailed }: { loadFailed: boolean }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-[var(--sys-gutter)] py-28 text-foreground">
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
    </div>
  );
}
