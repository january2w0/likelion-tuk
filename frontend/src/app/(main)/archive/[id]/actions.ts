"use server";

import { revalidatePath, updateTag } from "next/cache";

import { auth } from "@/auth";
import { parseSessionFields } from "@/lib/session-fields";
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

  const parsed = parseSessionFields(fields, "update");
  if (parsed.error) {
    return {
      ok: false,
      message: parsed.error === "schedule"
        ? "종료 시간은 시작 시간보다 늦어야 합니다."
        : "세션 정보를 확인해 주세요.",
    };
  }
  const { title, cycle, semester, tags, schedule, studyTime, capacity, summary } = parsed.value;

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
      message: publish
        ? "세션을 공개했습니다."
        : session.status === "공개"
          ? "저장했습니다."
          : "임시 저장했습니다.",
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
