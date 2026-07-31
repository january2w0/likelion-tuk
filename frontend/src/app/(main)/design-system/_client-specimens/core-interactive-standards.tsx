"use client";

import * as React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { OverlayPreviewFrame } from "../_components/overlay-preview-frame";
import styles from "../design-system-v2.module.css";

function CoreSelectionDemo() {
  const [filter, setFilter] = React.useState("all");

  return (
    <div className={styles.selectionScenarioGrid}>
      <section data-surface="workbench" className={styles.workbenchControlScope}>
        <div className={styles.scenarioLabel}>
          <span>VIEW SWITCH</span>
          <p>한 문맥 안의 관련 패널</p>
        </div>
        <Tabs defaultValue="overview" className={styles.tabsDemo}>
          <TabsList aria-label="프로젝트 상세 보기">
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="activity">활동 12</TabsTrigger>
            <TabsTrigger value="members">구성원 6</TabsTrigger>
            <TabsTrigger value="private" disabled>비공개</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className={styles.tabPanel}>
            <strong>01</strong><p>목표, 담당 파트와 최근 변경을 같은 상세 문맥에서 확인합니다.</p>
          </TabsContent>
          <TabsContent value="activity" className={styles.tabPanel}>
            <strong>12</strong><p>선택한 프로젝트에 연결된 최근 활동만 시간순으로 표시합니다.</p>
          </TabsContent>
          <TabsContent value="members" className={styles.tabPanel}>
            <strong>06</strong><p>프로젝트를 만드는 구성원과 각자의 역할을 표시합니다.</p>
          </TabsContent>
        </Tabs>
      </section>
      <section data-surface="sheet" className={styles.sheetControlScope}>
        <div className={styles.scenarioLabel}>
          <span>FILTER STATE</span>
          <p>결과 집합의 조건</p>
        </div>
        <div className={styles.filterDemo}>
          <span id="project-filter-label">공개 상태</span>
          <ToggleGroup
            type="single"
            variant="outline"
            value={filter}
            onValueChange={(nextValue) => {
              if (nextValue) setFilter(nextValue);
            }}
            aria-labelledby="project-filter-label"
          >
            <ToggleGroupItem value="all">전체 12</ToggleGroupItem>
            <ToggleGroupItem value="ongoing">진행 4</ToggleGroupItem>
            <ToggleGroupItem value="complete">완료 8</ToggleGroupItem>
          </ToggleGroup>
          <p role="status" aria-live="polite">
            {filter === "all" ? "전체 프로젝트 12개" : filter === "ongoing" ? "진행 중인 프로젝트 4개" : "완료된 프로젝트 8개"}
          </p>
        </div>
      </section>
    </div>
  );
}

function CoreAlertDialogDemo() {
  return (
    <OverlayPreviewFrame
      src="/design-system-preview/alert-dialog"
      title="AlertDialog 실제 동작 미리보기"
    />
  );
}

export { CoreAlertDialogDemo, CoreSelectionDemo };
