import { NextRequest, NextResponse } from "next/server";
import { getMemberByStudentId, updatePageMarkdown } from "@/lib/notion";

export async function PATCH(req: NextRequest) {
  try {
    const { pageId, content, studentId } = await req.json();

    if (!studentId || !pageId || typeof content !== "string") {
      return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
    }

    // 회원 인증
    const member = await getMemberByStudentId(studentId.trim());
    if (!member) {
      return NextResponse.json({ error: "인증된 멋사 TUK 회원이 아닙니다." }, { status: 401 });
    }

    await updatePageMarkdown(pageId, content);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[wiki/content]", err);
    return NextResponse.json({ error: "저장에 실패했습니다." }, { status: 500 });
  }
}
