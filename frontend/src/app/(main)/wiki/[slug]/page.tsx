import { getMemberBySlug, getPageMarkdown, getAllMembers } from "@/lib/notion";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Crown,
  ChevronLeft,
  GraduationCap,
  Code,
  Server,
  Palette,
  Users,
  BookOpen,
  Hash,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { WikiEditor } from "@/components/wiki/wiki-editor";
import { cn } from "@/lib/utils";

const PART_ICON: Record<string, React.ElementType> = {
  프론트엔드: Code,
  백엔드: Server,
  기획: Palette,
  파이썬팀: Server,
};

const PART_COLOR: Record<string, string> = {
  프론트엔드: "text-sky-400 bg-sky-400/10 border-sky-400/30",
  백엔드: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  기획: "text-orange-400 bg-orange-400/10 border-orange-400/30",
  파이썬팀: "text-purple-400 bg-purple-400/10 border-purple-400/30",
};

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

export async function generateStaticParams() {
  const members = await getAllMembers();
  return members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const member = await getMemberBySlug(slug);
  if (!member) return {};
  return {
    title: `${member.name} | 멋사 TUK 위키`,
    description: `${member.name} — ${member.department} ${member.cohort}기 ${member.part}`,
  };
}

export default async function WikiMemberPage({ params }: Props) {
  const { slug } = await params;
  const member = await getMemberBySlug(slug);
  if (!member) notFound();

  const markdown = await getPageMarkdown(member.notionPageId);

  const PartIcon = PART_ICON[member.part] ?? Server;
  const partColor = PART_COLOR[member.part] ?? "";

  const infoRows = [
    { icon: Hash, label: "학번", value: member.studentId },
    { icon: GraduationCap, label: "학과", value: member.department },
    { icon: PartIcon, label: "파트", value: member.part },
    { icon: Users, label: "파트장", value: member.leader },
    { icon: BookOpen, label: "기수", value: `${member.cohort}기` },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* 상단 네비게이션 바 (나무위키 스타일) */}
      <div className="sticky top-0 z-10 border-b border-border bg-card/90 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 h-12 flex items-center gap-3 text-sm">
          <Link
            href="/wiki"
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="size-4" />
            위키 목록
          </Link>
          <span className="text-border">/</span>
          <span className="text-foreground font-medium">{member.name}</span>
          {member.isExecutive && <Crown className="size-3.5 text-primary ml-0.5" />}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 메인 콘텐츠 */}
          <div className="flex-1 min-w-0">
            <div className="border-b border-border pb-4 mb-6">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl font-bold text-foreground">{member.name}</h1>
                {member.isExecutive && (
                  <Badge className="bg-primary/20 text-primary border-primary/30 gap-1">
                    <Crown className="size-3" />
                    운영진
                  </Badge>
                )}
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border",
                    partColor
                  )}
                >
                  <PartIcon className="size-3.5" />
                  {member.part}
                </span>
              </div>
              <p className="text-muted-foreground mt-1 text-sm">
                멋쟁이사자처럼 한국공학대학교 14기 · {member.cohort}기 · {member.department}
              </p>
            </div>

            {/* 편집 가능한 위키 본문 */}
            <WikiEditor pageId={member.notionPageId} initialMarkdown={markdown} />
          </div>

          {/* 인포박스 (나무위키 스타일) */}
          <aside className="lg:w-64 shrink-0">
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="bg-primary/15 border-b border-border px-4 py-3 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl font-bold text-primary">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <p className="font-bold text-foreground">{member.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{member.department}</p>
              </div>

              <div className="divide-y divide-border">
                {infoRows.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 px-4 py-2.5">
                    <Icon className="size-3.5 text-muted-foreground shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                        {label}
                      </p>
                      <p className="text-sm text-foreground font-medium truncate">{value}</p>
                    </div>
                  </div>
                ))}

                <div className="flex items-center gap-3 px-4 py-2.5">
                  <span className="size-3.5 shrink-0 flex items-center justify-center">
                    <span
                      className={cn(
                        "size-2 rounded-full",
                        member.isActive ? "bg-emerald-400" : "bg-muted-foreground"
                      )}
                    />
                  </span>
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                      활동 상태
                    </p>
                    <p className="text-sm text-foreground font-medium">
                      {member.isActive ? "활동 중" : "비활동"}
                    </p>
                  </div>
                </div>

                {member.attendedOT && (
                  <div className="px-4 py-2.5">
                    <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                      OT 참석
                    </Badge>
                  </div>
                )}
              </div>
            </div>

            <p className="text-[10px] text-muted-foreground mt-2 text-center">
              데이터 출처: Notion DB
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
