import { getAllMembers } from "@/lib/notion";
import Link from "next/link";
import { Crown, Users, Code, Palette, Server } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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

export const revalidate = 3600;

export default async function WikiPage() {
  const members = await getAllMembers();

  const byCohort = members.reduce<Record<number, typeof members>>((acc, m) => {
    if (!acc[m.cohort]) acc[m.cohort] = [];
    acc[m.cohort].push(m);
    return acc;
  }, {});

  const cohorts = Object.keys(byCohort)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="min-h-screen bg-background">
      {/* 헤더 */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 py-10">
          <div className="flex items-center gap-3 mb-2">
            <Users className="size-7 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">멋사 TUK 위키</h1>
          </div>
          <p className="text-muted-foreground">
            멋쟁이사자처럼 한국공학대학교 14기 회원 정보
          </p>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span>총 {members.length}명</span>
            <span>·</span>
            <span>임원 {members.filter((m) => m.isExecutive).length}명</span>
          </div>
        </div>
      </div>

      {/* 회원 목록 */}
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        {cohorts.map((cohort) => (
          <section key={cohort}>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center font-bold">
                {cohort}
              </span>
              기수
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {byCohort[cohort].map((member) => {
                const PartIcon = PART_ICON[member.part] ?? Server;
                const partColor = PART_COLOR[member.part] ?? "";

                return (
                  <Link
                    key={member.id}
                    href={`/wiki/${member.slug}`}
                    className="group block rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-card/80 transition-all duration-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          {member.isExecutive && (
                            <Crown className="size-3.5 text-primary shrink-0" />
                          )}
                          <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {member.name}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {member.department}
                        </p>
                      </div>

                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border shrink-0",
                          partColor
                        )}
                      >
                        <PartIcon className="size-3" />
                        {member.part}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{member.studentId}</span>
                      {member.attendedOT && (
                        <Badge variant="outline" className="text-[10px] py-0 h-4">
                          OT
                        </Badge>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
