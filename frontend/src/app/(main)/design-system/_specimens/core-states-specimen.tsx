import {
  CheckCircle2,
  Database,
  RefreshCw,
  Trash2,
  TriangleAlert,
} from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { SectionHeader } from "../_components/section-header";
import { SemanticBadge } from "../_components/semantic-badge";
import { SpecimenFrame } from "../_components/specimen-frame";

export function CoreStatesSpecimen() {
  return (
    <section>
      <SectionHeader
        title="Feedback & Data States"
        id="states"
        index="16"
        eyebrow="primitive"
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <SpecimenFrame
          title="비동기 피드백"
          description="진행 중에는 busy 상태를, 완료·실패 후에는 다음 행동이 포함된 메시지를 같은 자리에서 제공합니다."
          tokens={["aria-busy", "aria-live", "Alert", "Spinner"]}
        >
          <div className="grid gap-3">
            <div className="flex flex-wrap items-center gap-2 rounded-lg bg-background/35 p-3 elevation-1">
              <Button type="button" disabled aria-busy="true">
                <Spinner aria-label="저장 중" />
                저장 중…
              </Button>
              <p className="text-xs text-muted-foreground">
                요청이 시작된 뒤에만 버튼을 비활성화합니다.
              </p>
            </div>
            <Alert role="status" aria-live="polite" className="border-[color-mix(in_oklab,var(--ds-status-success)_28%,var(--border))] bg-[color-mix(in_oklab,var(--ds-status-success)_8%,transparent)]">
              <CheckCircle2 className="text-[var(--ds-status-success)]" aria-hidden="true" />
              <AlertTitle>프로젝트가 저장되었습니다</AlertTitle>
              <AlertDescription>
                공개 전 검수 목록에서 링크와 README 상태를 확인하세요.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive" aria-live="assertive">
              <TriangleAlert aria-hidden="true" />
              <AlertTitle>자료를 불러오지 못했습니다</AlertTitle>
              <AlertDescription>
                네트워크 연결을 확인한 뒤 다시 시도하세요.
              </AlertDescription>
            </Alert>
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="파괴적 행동 확인"
          description="삭제처럼 되돌리기 어려운 행동은 대상과 결과를 다시 말하고 명시적인 확인을 받습니다."
          tokens={["AlertDialog", "focus return", "destructive"]}
        >
          <div className="flex min-h-48 flex-col items-start justify-between gap-6 rounded-lg bg-background/35 p-4 elevation-1">
            <div>
              <p className="text-sm font-semibold text-foreground">데모데이 발표자료</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                공개 링크 1개와 연결된 아카이브 기록이 있습니다.
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="destructive">
                  <Trash2 data-icon="inline-start" aria-hidden="true" />
                  발표자료 삭제
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>발표자료를 삭제할까요?</AlertDialogTitle>
                  <AlertDialogDescription>
                    “데모데이 발표자료”와 공개 링크가 목록에서 제거됩니다. 이 작업은 되돌릴 수 없습니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>취소</AlertDialogCancel>
                  <AlertDialogAction className="border-destructive/40 bg-destructive/15 text-destructive hover:bg-destructive/25">
                    발표자료 삭제
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="데이터 테이블"
          description="열 제목, 상태, 날짜, 다음 행동이 비교 가능한 밀도로 유지되어야 합니다."
          tokens={["Table", "tabular-nums", "status"]}
        >
          <div className="overflow-hidden rounded-lg border border-border bg-background/35">
            <Table aria-label="프로젝트 검수 상태">
              <TableHeader>
                <TableRow>
                  <TableHead>프로젝트</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>수정일</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Campus Map Builder</TableCell>
                  <TableCell><SemanticBadge tone="warning">검수 중</SemanticBadge></TableCell>
                  <TableCell className="font-mono text-xs tabular-nums">2026.07.18</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Session Archive</TableCell>
                  <TableCell><SemanticBadge tone="success">공개</SemanticBadge></TableCell>
                  <TableCell className="font-mono text-xs tabular-nums">2026.07.16</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="테이블 대체 상태"
          description="loading·empty·error는 테이블 바깥의 임시 장식이 아니라 동일한 결과 영역을 대체합니다."
          tokens={["Skeleton", "empty", "error"]}
        >
          <div className="grid gap-3">
            <div role="status" aria-label="프로젝트 목록 불러오는 중" className="grid gap-2 rounded-lg border border-border bg-background/35 p-3">
              <span className="sr-only">프로젝트 목록을 불러오는 중…</span>
              <Skeleton className="h-4 w-2/5" aria-hidden="true" />
              <Skeleton className="h-9 w-full" aria-hidden="true" />
              <Skeleton className="h-9 w-full" aria-hidden="true" />
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-border bg-background/35 p-3">
              <Database className="mt-0.5 size-4 text-muted-foreground" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-foreground">표시할 프로젝트가 없습니다</p>
                <p className="mt-1 text-xs text-muted-foreground">필터를 초기화하거나 첫 프로젝트를 등록하세요.</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-destructive/25 bg-destructive/5 p-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-destructive">목록 동기화 실패</p>
                <p className="mt-1 text-xs text-muted-foreground">연결을 확인한 뒤 다시 불러오세요.</p>
              </div>
              <Button type="button" size="sm" variant="outline">
                <RefreshCw aria-hidden="true" />
                다시 불러오기
              </Button>
            </div>
          </div>
        </SpecimenFrame>
      </div>
    </section>
  );
}

