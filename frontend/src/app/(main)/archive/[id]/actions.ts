"use server";

import { revalidatePath, updateTag } from "next/cache";

import { auth } from "@/auth";
import {
  archiveSession,
  canEditSession,
  countConfirmedSessionApplications,
  createConfirmedSessionApplication,
  getMemberByEmail,
  getSessionById,
  hasConfirmedSessionApplication,
  updatePageMarkdown,
  updateSessionDetails,
  updateSessionStatus,
} from "@/lib/notion";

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

export type SessionApplicationState = {
  ok: boolean;
  message: string;
};

export async function applyToSession(
  sessionId: string,
  previousState: SessionApplicationState,
): Promise<SessionApplicationState> {
  if (previousState.ok) return previousState;

  const login = await auth();
  const email = login?.user?.email;
  if (!email) return { ok: false, message: "로그인 후 신청해 주세요." };

  try {
    const member = await getMemberByEmail(email);
    if (!member?.isActive) return { ok: false, message: "활동 회원만 신청할 수 있습니다." };

    const session = await getSessionById(sessionId);
    if (!session || session.status !== "공개" || session.applyStatus !== "open") {
      return { ok: false, message: "현재 신청할 수 없는 세션입니다." };
    }

    if (await hasConfirmedSessionApplication(sessionId, member.notionPageId)) {
      return { ok: true, message: "이미 신청한 세션입니다." };
    }

    const confirmedCount = await countConfirmedSessionApplications(sessionId);
    if (session.capacity < 1 || confirmedCount >= session.capacity) {
      return { ok: false, message: "정원이 마감되었습니다." };
    }

    await createConfirmedSessionApplication({
      sessionId,
      sessionTitle: session.title,
      memberId: member.notionPageId,
      memberName: member.name,
    });

    return { ok: true, message: "세션 신청이 완료되었습니다." };
  } catch (error) {
    console.error("[session/apply]", error);
    return { ok: false, message: "신청을 처리하지 못했습니다. 다시 시도해 주세요." };
  }
}

export async function updateSessionContent(
  sessionId: string,
  content: string,
  publish: boolean,
  fields?: FormData,
): Promise<{ ok: boolean; message: string }> {
  const login = await auth();
  const email = login?.user?.email;
  if (!email) return { ok: false, message: "로그인이 필요합니다." };
  if (typeof content !== "string" || content.length > 100_000) {
    return { ok: false, message: "작성한 내용을 확인해 주세요." };
  }

  const title = String(fields?.get("title") ?? "").trim();
  const cycleSemester = String(fields?.get("cycleSemester") ?? "").trim();
  const scheduleDay = String(fields?.get("scheduleDay") ?? "").trim();
  const scheduleStartTime = String(fields?.get("scheduleStartTime") ?? "").trim();
  const scheduleEndTime = String(fields?.get("scheduleEndTime") ?? "").trim();
  const studyTime = String(fields?.get("studyTime") ?? "").trim();
  const summary = String(fields?.get("summary") ?? "").trim();
  const capacity = Number(fields?.get("capacity") ?? 0);
  const tags = [...new Set((fields?.getAll("tags") ?? [])
    .map(String)
    .map((tag) => tag.trim())
    .filter(Boolean))];
  const separatorIndex = cycleSemester.lastIndexOf("|");
  const cycle = cycleSemester.slice(0, separatorIndex).trim();
  const semester = cycleSemester.slice(separatorIndex + 1).trim();

  if (
    !fields
    || !title
    || title.length > 100
    || !cycle
    || !["1학기", "2학기"].includes(semester)
    || !WEEKDAY_OPTIONS.includes(scheduleDay as (typeof WEEKDAY_OPTIONS)[number])
    || !TIME_PATTERN.test(scheduleStartTime)
    || !TIME_PATTERN.test(scheduleEndTime)
    || !STUDY_TIME_OPTIONS.includes(studyTime as (typeof STUDY_TIME_OPTIONS)[number])
    || !Number.isInteger(capacity)
    || capacity < 1
    || capacity > 100
    || !tags.length
    || tags.length > 10
    || tags.some((tag) => tag.length > 50)
    || summary.length > 300
  ) {
    return { ok: false, message: "세션 정보를 확인해 주세요." };
  }

  if (scheduleStartTime >= scheduleEndTime) {
    return { ok: false, message: "종료 시간은 시작 시간보다 늦어야 합니다." };
  }

  const schedule = `${scheduleDay} ${scheduleStartTime} - ${scheduleEndTime}`;

  try {
    const [member, session] = await Promise.all([
      getMemberByEmail(email),
      getSessionById(sessionId),
    ]);
    if (!session) return { ok: false, message: "세션을 찾을 수 없습니다." };
    if (!canEditSession(member, session)) {
      return { ok: false, message: "이 세션을 편집할 권한이 없습니다." };
    }

    await Promise.all([
      updatePageMarkdown(sessionId, content),
      updateSessionDetails(sessionId, {
        title,
        cycle,
        semester,
        schedule,
        studyTime,
        capacity,
        tags,
        summary,
      }),
    ]);
    if (publish) await updateSessionStatus(sessionId, "공개");
    updateTag("notion-sessions");
    revalidatePath("/archive");
    revalidatePath(`/archive/${sessionId}`);
    return {
      ok: true,
      message: publish ? "세션을 공개했습니다." : "임시 저장했습니다.",
    };
  } catch (error) {
    console.error("[session/update]", error);
    return { ok: false, message: "세션을 저장하지 못했습니다. 다시 시도해 주세요." };
  }
}

export async function deleteSession(
  sessionId: string,
): Promise<{ ok: boolean; message: string }> {
  const login = await auth();
  const email = login?.user?.email;
  if (!email) return { ok: false, message: "로그인이 필요합니다." };

  try {
    const [member, session] = await Promise.all([
      getMemberByEmail(email),
      getSessionById(sessionId),
    ]);
    if (!session) return { ok: false, message: "세션을 찾을 수 없습니다." };
    if (!canEditSession(member, session)) {
      return { ok: false, message: "이 세션을 삭제할 권한이 없습니다." };
    }

    await archiveSession(sessionId);
    updateTag("notion-sessions");
    revalidatePath("/archive");
    revalidatePath(`/archive/${sessionId}`);
    return { ok: true, message: "세션을 삭제했습니다." };
  } catch (error) {
    console.error("[session/delete]", error);
    return { ok: false, message: "세션을 삭제하지 못했습니다. 다시 시도해 주세요." };
  }
}
