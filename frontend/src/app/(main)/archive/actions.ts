"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { createSessionDraft as createNotionSessionDraft, getMemberByEmail } from "@/lib/notion";

export type CreateSessionState = { error: string };

const STUDY_TIME_OPTIONS = [
  "주 1시간 미만",
  "주 1~2시간",
  "주 2~3시간",
  "주 3~4시간",
  "주 4시간 이상",
] as const;

const SESSION_TEMPLATE = `## 세션 소개

세션의 목표와 다루는 내용을 작성해 주세요.

## 추천 대상

- 이 세션이 필요한 사람을 작성해 주세요.

## 커리큘럼

| 주차 | 주제 | 내용 |
| --- | --- | --- |
| 1주차 |  |  |

## 진행 방식

일정, 준비물, 운영 방식을 작성해 주세요.`;

export async function createSessionDraft(
  _previousState: CreateSessionState,
  formData: FormData,
): Promise<CreateSessionState> {
  const login = await auth();
  const email = login?.user?.email;
  if (!email) return { error: "로그인 후 세션을 개설해 주세요." };

  const member = await getMemberByEmail(email);
  if (!member?.isActive) return { error: "활동 회원만 세션을 개설할 수 있습니다." };

  const title = String(formData.get("title") ?? "").trim();
  const cycleSemester = String(formData.get("cycleSemester") ?? "").trim();
  const tag = String(formData.get("tag") ?? "").trim();
  const schedule = String(formData.get("schedule") ?? "").trim();
  const studyTime = String(formData.get("studyTime") ?? "").trim();
  const separatorIndex = cycleSemester.lastIndexOf("|");
  const cycle = cycleSemester.slice(0, separatorIndex).trim();
  const semester = cycleSemester.slice(separatorIndex + 1).trim();

  if (
    !title
    || title.length > 100
    || !cycle
    || !["1학기", "2학기"].includes(semester)
    || !tag
    || !schedule
    || schedule.length > 100
    || !STUDY_TIME_OPTIONS.includes(studyTime as (typeof STUDY_TIME_OPTIONS)[number])
  ) {
    return { error: "입력한 세션 정보를 확인해 주세요." };
  }

  let pageId: string;
  try {
    pageId = await createNotionSessionDraft({
      title,
      cycle,
      semester,
      mentorId: member.notionPageId,
      tag,
      schedule,
      studyTime,
      markdown: SESSION_TEMPLATE,
    });
  } catch (error) {
    console.error("[session/create]", error);
    return { error: "세션 초안을 만들지 못했습니다. 다시 시도해 주세요." };
  }

  updateTag("notion-sessions");
  revalidatePath("/archive");
  redirect(`/archive/${pageId}?edit=1`);
}
