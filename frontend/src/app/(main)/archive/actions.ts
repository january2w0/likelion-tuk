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

const WEEKDAY_OPTIONS = [
  "월요일",
  "화요일",
  "수요일",
  "목요일",
  "금요일",
  "토요일",
  "일요일",
] as const;
const TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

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
  const tags = formData
    .getAll("tags")
    .map(String)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const scheduleDay = String(formData.get("scheduleDay") ?? "").trim();
  const scheduleStartTime = String(formData.get("scheduleStartTime") ?? "").trim();
  const scheduleEndTime = String(formData.get("scheduleEndTime") ?? "").trim();
  const studyTime = String(formData.get("studyTime") ?? "").trim();
  const capacity = Number(formData.get("capacity"));
  const separatorIndex = cycleSemester.lastIndexOf("|");
  const cycle = cycleSemester.slice(0, separatorIndex).trim();
  const semester = cycleSemester.slice(separatorIndex + 1).trim();

  if (
    !title
    || title.length > 100
    || !cycle
    || !["1학기", "2학기"].includes(semester)
    || !tags.length
    || !WEEKDAY_OPTIONS.includes(scheduleDay as (typeof WEEKDAY_OPTIONS)[number])
    || !TIME_PATTERN.test(scheduleStartTime)
    || !TIME_PATTERN.test(scheduleEndTime)
    || !Number.isInteger(capacity)
    || capacity < 1
    || capacity > 100
    || !STUDY_TIME_OPTIONS.includes(studyTime as (typeof STUDY_TIME_OPTIONS)[number])
  ) {
    return { error: "입력한 세션 정보를 확인해 주세요." };
  }

  if (scheduleStartTime >= scheduleEndTime) {
    return { error: "종료 시간은 시작 시간보다 늦어야 합니다." };
  }

  const schedule = `${scheduleDay} ${scheduleStartTime} - ${scheduleEndTime}`;

  let pageId: string;
  try {
    pageId = await createNotionSessionDraft({
      title,
      cycle,
      semester,
      mentorId: member.notionPageId,
      tags,
      schedule,
      studyTime,
      capacity,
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
