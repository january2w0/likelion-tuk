import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  Code,
  Crown,
  Database,
  Filter,
  GraduationCap,
  Hash,
  KeyRound,
  LogIn,
  Pencil,
  Save,
  Search,
  Server,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import { SectionHeader } from "../_components/section-header";
import { SpecimenFrame } from "../_components/specimen-frame";

const wikiRows = [
  {
    name: "김태희",
    department: "컴퓨터공학부",
    part: "프론트엔드",
    studentId: "2024156040",
    cohort: "14기",
    permission: "편집 가능",
    attendedOT: true,
    lastEdited: "06.01",
    owner: true,
  },
  {
    name: "이민우",
    department: "인공지능학과",
    part: "백엔드",
    studentId: "2024156051",
    cohort: "14기",
    permission: "읽기 전용",
    attendedOT: true,
    lastEdited: "05.28",
    owner: false,
  },
  {
    name: "박지성",
    department: "산업디자인공학",
    part: "기획",
    studentId: "2024156062",
    cohort: "14기",
    permission: "승인 대기",
    attendedOT: false,
    lastEdited: "미작성",
    owner: false,
  },
  {
    name: "최하린",
    department: "컴퓨터공학부",
    part: "디자인",
    studentId: "2023156021",
    cohort: "13기",
    permission: "편집 가능",
    attendedOT: true,
    lastEdited: "05.12",
    owner: false,
  },
];

const permissionStyle = {
  "편집 가능": "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  "읽기 전용": "border-white/[0.08] bg-white/[0.035] text-muted-foreground",
  "승인 대기": "border-amber-400/20 bg-amber-400/10 text-amber-300",
} as const;

const profileRows = [
  { icon: Hash, label: "학번", value: "2024156040" },
  { icon: GraduationCap, label: "학과", value: "컴퓨터공학부" },
  { icon: Code, label: "파트", value: "프론트엔드" },
  { icon: Users, label: "소속", value: "14기 프론트엔드" },
  { icon: BookOpen, label: "문서", value: "개인 위키 1개" },
];

export function WikiPatternSpecimen() {
  return (
    <section>
      <SectionHeader
        title="위키 패턴"
        id="wiki-patterns"
        index="L-10"
        eyebrow="candidate"
      />
      <div className="grid gap-6">
        <SpecimenFrame
          title="운영진 위키 데이터베이스"
          description="위키의 기본 화면은 멤버 카드 쇼케이스보다 필터 가능한 database view에 가깝습니다. 기수, 파트, 권한, OT, 마지막 수정일이 행 단위로 읽혀야 합니다."
          tokens={["Wiki Database", "permission state", "cohort filter"]}
        >
          <div className="overflow-hidden rounded-2xl border ds-doc-surface">
            <div className="border-b border-white/[0.06] p-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Database className="size-4 text-sky-200" />
                    <h3 className="text-base font-semibold text-white">
                      멤버 위키
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    운영진이 실제로 확인하는 권한과 작성 상태를 함께 보여줍니다.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <ToggleGroup
                    type="single"
                    defaultValue="14기"
                    aria-label="위키 범위 필터"
                    className="flex flex-wrap gap-2"
                  >
                  {["전체", "14기", "프론트엔드", "편집 가능"].map(
                    (filter) => (
                      <ToggleGroupItem
                        key={filter}
                        value={filter}
                        className={cn(
                          "h-8 flex-none rounded-md border border-white/[0.08] bg-white/[0.025] px-3 text-xs font-semibold text-muted-foreground hover:text-white",
                          "data-[state=on]:border-sky-300/25 data-[state=on]:bg-sky-300/10 data-[state=on]:text-sky-100",
                        )}
                      >
                        {filter}
                      </ToggleGroupItem>
                    ),
                  )}
                  </ToggleGroup>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    className="border border-white/[0.08] bg-white/[0.035] text-muted-foreground hover:text-white"
                    aria-label="필터 열기"
                  >
                    <Filter className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
              <Field className="mt-4 gap-2">
                <FieldLabel htmlFor="wiki-directory-search" className="sr-only">위키 검색</FieldLabel>
                <InputGroup className="h-10 border-white/[0.06] bg-black/18">
                  <InputGroupAddon aria-hidden="true">
                    <Search className="size-4 text-muted-foreground/50" />
                  </InputGroupAddon>
                  <InputGroupInput
                  id="wiki-directory-search"
                  name="wiki-directory-search"
                  readOnly
                  value="김태희"
                  className="text-sm text-white"
                  />
                </InputGroup>
              </Field>
            </div>

            <div className="overflow-x-auto">
              <table className="spec-table w-full min-w-[760px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-white/[0.035] text-[11px] font-semibold text-muted-foreground">
                    <th className="p-3">이름</th>
                    <th className="p-3">파트</th>
                    <th className="p-3">기수</th>
                    <th className="p-3">OT</th>
                    <th className="p-3">마지막 수정</th>
                    <th className="p-3 text-right">권한</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.055] font-medium text-white/90">
                  {wikiRows.map((row) => (
                    <tr
                      key={row.studentId}
                      className="transition-colors duration-[var(--duration-fast)] hover:bg-white/[0.025]"
                    >
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <span className="flex size-7 items-center justify-center rounded-md border border-white/[0.07] bg-white/[0.035] text-xs font-semibold text-white">
                            {row.name.slice(0, 1)}
                          </span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-1.5 font-semibold text-white">
                              {row.name}
                              {row.owner && (
                                <Crown className="size-3.5 text-sky-200" />
                              )}
                            </span>
                            <span className="block truncate text-[11px] text-muted-foreground">
                              {row.department} · {row.studentId}
                            </span>
                          </span>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-2 py-0.5 text-[11px] text-white/80">
                          <Server className="size-3" />
                          {row.part}
                        </span>
                      </td>
                      <td className="p-3 text-muted-foreground">
                        {row.cohort}
                      </td>
                      <td className="p-3">
                        <span
                          className={
                            row.attendedOT
                              ? "text-emerald-300"
                              : "text-amber-300"
                          }
                        >
                          {row.attendedOT ? "참석" : "미확인"}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-muted-foreground">
                        {row.lastEdited}
                      </td>
                      <td className="p-3 text-right">
                        <Badge
                          className={cn(
                            "rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                            permissionStyle[
                              row.permission as keyof typeof permissionStyle
                            ],
                          )}
                        >
                          {row.permission}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </SpecimenFrame>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <SpecimenFrame
            title="위키 편집 화면"
            description="위키 상세의 편집 toolbar, markdown hint, textarea, error 상태입니다."
            tokens={["Editor Shell", "save state", "Markdown"]}
          >
            <div className="rounded-2xl border ds-data-surface p-5">
              <div className="mb-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <span className="text-xs text-muted-foreground">
                  <span className="font-semibold text-white">김태희</span>{" "}
                  님으로 편집 중
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-xs"
                  >
                    <X className="size-3" />
                    취소
                  </Button>
                  <Button size="sm" className="gap-1.5 text-xs">
                    <Save className="size-3" />
                    저장
                  </Button>
                </div>
              </div>
              <div className="mb-3 flex items-center gap-2 rounded-md border border-amber-400/18 bg-amber-400/10 p-2 text-xs text-amber-200">
                <AlertCircle className="size-3.5 shrink-0" />
                저장 전 권한을 다시 확인하고 있습니다.
              </div>
              <p className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <Badge
                  variant="outline"
                  className="h-5 rounded-full border-white/[0.08] bg-white/[0.035] px-2 py-0 text-[10px] text-muted-foreground"
                >
                  Markdown
                </Badge>
                마크다운 사용 가능:{" "}
                <code className="rounded bg-muted px-1"># 제목</code>{" "}
                <code className="rounded bg-muted px-1">- 목록</code>
              </p>
              <Textarea
                readOnly
                value={
                  "# 김태희\n\n프론트엔드 파트에서 Next.js와 디자인 시스템을 학습하고 있습니다.\n\n- React\n- TypeScript\n- UI Engineering"
                }
                className="min-h-[260px] resize-y border-border bg-[#111821] font-mono text-sm leading-relaxed"
              />
            </div>
          </SpecimenFrame>

          <SpecimenFrame
            title="위키 프로필 정보"
            description="위키 상세 우측 정보 박스입니다. 개인정보보다 운영에 필요한 행 정보가 먼저 읽히게 둡니다."
            tokens={["Info Box", "profile rows"]}
          >
            <aside className="overflow-hidden rounded-xl border ds-doc-surface">
              <div className="border-b border-white/[0.06] bg-white/[0.03] px-4 py-4 text-center">
                <div className="mx-auto mb-2 flex size-16 items-center justify-center rounded-full border border-sky-300/24 bg-sky-300/10">
                  <span className="text-2xl font-semibold text-sky-100">
                    김
                  </span>
                </div>
                <p className="font-semibold text-foreground">김태희</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  컴퓨터공학부
                </p>
              </div>
              <div className="divide-y divide-white/[0.06]">
                {profileRows.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 px-4 py-2.5"
                  >
                    <Icon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium text-muted-foreground">
                        {label}
                      </p>
                      <p className="truncate text-sm font-medium text-foreground">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="px-4 py-2.5">
                  <Badge
                    variant="outline"
                    className="border-emerald-400/25 bg-emerald-400/10 text-xs text-emerald-300"
                  >
                    OT 참석
                  </Badge>
                </div>
              </div>
            </aside>
          </SpecimenFrame>
        </div>

        <SpecimenFrame
          title="위키 인증 모달"
          description="편집 권한을 얻기 위한 인증 modal form입니다. 인증은 행동 전 단계라 색은 경고가 아니라 neutral/focus로 유지합니다."
          tokens={["Auth Dialog", "Input", "Button"]}
        >
          <div className="ds-surface mx-auto max-w-sm rounded-2xl border border-white/[0.055] p-6 elevation-4">
            <div className="mb-5">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                <LogIn className="size-5 text-sky-200" />
                멋사 TUK 회원 인증
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                학번을 입력하면 위키 편집 권한이 활성화됩니다.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Field className="gap-1.5">
                <FieldLabel htmlFor="wiki-student-id">학번</FieldLabel>
                <Input
                  id="wiki-student-id"
                  name="student-id"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="예: 2024156040…"
                  className="border-border bg-input"
                />
              </Field>
              <Button className="w-full justify-center">
                <KeyRound className="size-4" aria-hidden="true" />
                인증하기
              </Button>
            </div>
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="위키 상세 헤더"
          description="위키 상세의 breadcrumb/topbar와 article header입니다. 상태와 권한 badge는 제목보다 작게 둡니다."
          tokens={["Topbar", "Article Header"]}
        >
          <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-background">
            <div className="border-b border-border bg-card/90 px-4 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-3 text-sm">
                <a
                  href="#"
                  className="flex items-center gap-1 text-muted-foreground"
                >
                  <ChevronLeft className="size-4" />
                  위키 목록
                </a>
                <span className="text-border">/</span>
                <span className="font-medium text-foreground">김태희</span>
                <Crown className="size-3.5 text-sky-200" />
              </div>
            </div>
            <div className="p-6">
              <div className="mb-6 border-b border-border pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-3xl font-semibold text-foreground">
                    김태희
                  </h3>
                  <Badge className="gap-1 border-sky-400/25 bg-sky-400/10 text-sky-200">
                    <Crown className="size-3" />
                    운영진
                  </Badge>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-300">
                    <Pencil className="size-3.5" />
                    편집 가능
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  멋쟁이사자처럼 한국공학대학교 14기 · 컴퓨터공학부
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                  <ShieldAlert className="size-4 text-amber-300" />
                  작성 대기
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  아직 작성된 내용이 없습니다. 편집 권한이 있는 회원은 기본
                  소개와 프로젝트 링크를 먼저 작성합니다.
                </p>
              </div>
            </div>
          </div>
        </SpecimenFrame>
      </div>
    </section>
  );
}
