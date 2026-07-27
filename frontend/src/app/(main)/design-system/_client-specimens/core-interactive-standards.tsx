"use client";

import { Trash2 } from "lucide-react";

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import styles from "../design-system-v2.module.css";

function CoreTabsDemo() {
  return (
    <Tabs defaultValue="all" className={styles.tabsDemo}>
      <TabsList aria-label="프로젝트 상태 보기">
        <TabsTrigger value="all">전체 12</TabsTrigger>
        <TabsTrigger value="ongoing">진행 중 4</TabsTrigger>
        <TabsTrigger value="complete">완료 8</TabsTrigger>
        <TabsTrigger value="disabled" disabled>비공개</TabsTrigger>
      </TabsList>
      <TabsContent value="all" className={styles.tabPanel}><strong>12</strong><p>전체 프로젝트를 최신 업데이트 순으로 표시합니다.</p></TabsContent>
      <TabsContent value="ongoing" className={styles.tabPanel}><strong>04</strong><p>현재 진행 중인 프로젝트만 표시합니다.</p></TabsContent>
      <TabsContent value="complete" className={styles.tabPanel}><strong>08</strong><p>공개 완료된 프로젝트만 표시합니다.</p></TabsContent>
    </Tabs>
  );
}

function CoreAlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="destructive"><Trash2 data-icon="inline-start" aria-hidden="true" /> 프로젝트 삭제</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>StudyMate 프로젝트를 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>프로젝트 설명과 연결된 이미지가 함께 제거됩니다. 이 작업은 되돌릴 수 없습니다.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction variant="destructive">StudyMate 삭제</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export { CoreAlertDialogDemo, CoreTabsDemo };
