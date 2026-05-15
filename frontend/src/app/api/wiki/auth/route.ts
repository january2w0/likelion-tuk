import { NextRequest, NextResponse } from "next/server";
import { getMemberByStudentId } from "@/lib/notion";

export async function POST(req: NextRequest) {
  try {
    const { studentId } = await req.json();

    if (!studentId || typeof studentId !== "string") {
      return NextResponse.json({ error: "학번을 입력해주세요." }, { status: 400 });
    }

    const member = await getMemberByStudentId(studentId.trim());

    if (!member) {
      return NextResponse.json(
        { error: "등록된 멋사 TUK 회원이 아닙니다." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      name: member.name,
      studentId: member.studentId,
      slug: member.slug,
    });
  } catch (err) {
    console.error("[wiki/auth]", err);
    return NextResponse.json({ error: "서버 오류가 발생했습니다." }, { status: 500 });
  }
}
