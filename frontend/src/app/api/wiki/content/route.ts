import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { auth } from "@/auth";
import { getMemberByEmail, updatePageMarkdown } from "@/lib/notion";

export async function PATCH(req: NextRequest) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object" || !("pageId" in payload) || !("content" in payload)) {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  try {
    const { pageId, content } = payload;

    if (typeof pageId !== "string" || typeof content !== "string") {
      return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
    }

    const login = await auth();
    const email = login?.user?.email;
    if (!email) {
      return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401 });
    }

    const member = await getMemberByEmail(email);
    if (!member?.isActive) {
      return NextResponse.json({ error: "인증된 멋사 TUK 회원이 아닙니다." }, { status: 401 });
    }

    if (member.notionPageId !== pageId) {
      return NextResponse.json({ error: "본인의 위키만 수정할 수 있습니다." }, { status: 403 });
    }

    await updatePageMarkdown(pageId, content);
    revalidateTag("notion-members", { expire: 0 });
    revalidatePath(`/wiki/${member.slug}`);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[wiki/content]", err);
    return NextResponse.json({ error: "저장에 실패했습니다." }, { status: 500 });
  }
}
