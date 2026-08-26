"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  CalendarRange,
  Clock3,
  Tags,
  UsersRound,
} from "lucide-react";

import { CapacityStepper } from "@/components/capacity-stepper";
import { TagMultiCombobox } from "@/components/tag-multi-combobox";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const WEEKDAY_OPTIONS = [
  "월요일",
  "화요일",
  "수요일",
  "목요일",
  "금요일",
  "토요일",
  "일요일",
];
const WEEKDAY_ITEMS = Object.fromEntries(
  WEEKDAY_OPTIONS.map((value) => [value, value]),
);
const SIDEBAR_LABEL_CLASS =
  "flex items-center gap-2 [font-size:var(--sys-type-meta-size)] text-muted-foreground";

type Option = {
  value: string;
  label: string;
};

export function SessionSidebarEditor({
  formId,
  cycleSemesterOptions,
  studyTimeOptions,
  tagOptions,
  initialCycleSemester,
  initialScheduleDay,
  initialScheduleStartTime,
  initialScheduleEndTime,
  initialStudyTime,
  initialCapacity,
  initialTags,
}: {
  formId: string;
  cycleSemesterOptions: Option[];
  studyTimeOptions: string[];
  tagOptions: string[];
  initialCycleSemester: string;
  initialScheduleDay: string;
  initialScheduleStartTime: string;
  initialScheduleEndTime: string;
  initialStudyTime: string;
  initialCapacity: number;
  initialTags: string[];
}) {
  const [selectedTags, setSelectedTags] = useState(initialTags);
  const cycleSemesterItems = Object.fromEntries(
    cycleSemesterOptions.map((option) => [option.value, option.label]),
  );
  const studyTimeItems = Object.fromEntries(
    studyTimeOptions.map((value) => [value, value]),
  );

  useEffect(() => {
    const resetTags = (event: Event) => {
      if ((event.target as HTMLFormElement | null)?.id === formId) {
        setSelectedTags(initialTags);
      }
    };

    document.addEventListener("reset", resetTags, true);
    return () => document.removeEventListener("reset", resetTags, true);
  }, [formId, initialTags]);

  function markDirty() {
    document.getElementById(formId)?.dispatchEvent(
      new Event("wiki-editor-fields-dirty"),
    );
  }

  return (
    <FieldGroup className="min-w-0 gap-4">
      <Field className="min-w-0">
        <FieldLabel htmlFor="edit-session-cycle" className={SIDEBAR_LABEL_CLASS}>
          <CalendarRange className="size-3.5 shrink-0" aria-hidden="true" />
          운영 기수
        </FieldLabel>
        <Select
          name="cycleSemester"
          form={formId}
          defaultValue={initialCycleSemester}
          items={cycleSemesterItems}
          modal={false}
          onValueChange={markDirty}
          required
        >
          <SelectTrigger id="edit-session-cycle" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent data-surface="sheet" align="start">
            <SelectGroup>
              {cycleSemesterOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <FieldSet className="min-w-0 gap-3">
        <FieldLegend
          variant="label"
          className={`${SIDEBAR_LABEL_CLASS} mb-2`}
          style={{ fontSize: "var(--sys-type-meta-size)" }}
        >
          <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
          세션 일정
        </FieldLegend>
        <FieldGroup className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-1 gap-y-2">
          <Field className="col-span-3 gap-1.5">
            <FieldLabel htmlFor="edit-session-schedule-day" className="sr-only">
              요일
            </FieldLabel>
            <Select
              name="scheduleDay"
              form={formId}
              defaultValue={initialScheduleDay}
              items={WEEKDAY_ITEMS}
              modal={false}
              onValueChange={markDirty}
              required
            >
              <SelectTrigger id="edit-session-schedule-day" className="w-full">
                <SelectValue placeholder="요일" />
              </SelectTrigger>
              <SelectContent data-surface="sheet" align="start">
                <SelectGroup>
                  {WEEKDAY_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>{option}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field className="min-w-0 gap-1.5">
            <FieldLabel htmlFor="edit-session-start-time" className="sr-only">
              시작 시간
            </FieldLabel>
            <Input
              id="edit-session-start-time"
              name="scheduleStartTime"
              form={formId}
              type="time"
              defaultValue={initialScheduleStartTime}
              onChange={markDirty}
              className="min-w-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:brightness-0"
              required
            />
          </Field>
          <span aria-hidden="true" className="text-center text-muted-foreground">–</span>
          <Field className="min-w-0 gap-1.5">
            <FieldLabel htmlFor="edit-session-end-time" className="sr-only">
              종료 시간
            </FieldLabel>
            <Input
              id="edit-session-end-time"
              name="scheduleEndTime"
              form={formId}
              type="time"
              defaultValue={initialScheduleEndTime}
              onChange={markDirty}
              className="min-w-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:brightness-0"
              required
            />
          </Field>
        </FieldGroup>
      </FieldSet>

      <Field className="min-w-0">
        <FieldLabel htmlFor="edit-session-study-time" className={SIDEBAR_LABEL_CLASS}>
          <Clock3 className="size-3.5 shrink-0" aria-hidden="true" />
          학습 시간
        </FieldLabel>
        <Select
          name="studyTime"
          form={formId}
          defaultValue={initialStudyTime}
          items={studyTimeItems}
          modal={false}
          onValueChange={markDirty}
          required
        >
          <SelectTrigger id="edit-session-study-time" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent data-surface="sheet" align="start">
            <SelectGroup>
              {studyTimeOptions.map((option) => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Field className="min-w-0">
        <FieldLabel htmlFor="edit-session-capacity" className={SIDEBAR_LABEL_CLASS}>
          <UsersRound className="size-3.5 shrink-0" aria-hidden="true" />
          정원
        </FieldLabel>
        <CapacityStepper
          id="edit-session-capacity"
          name="capacity"
          form={formId}
          defaultValue={initialCapacity || 1}
          onValueChange={markDirty}
        />
      </Field>

      <Field className="min-w-0">
        <FieldLabel htmlFor="edit-session-tags" className={SIDEBAR_LABEL_CLASS}>
          <Tags className="size-3.5 shrink-0" aria-hidden="true" />
          분야
        </FieldLabel>
        <TagMultiCombobox
          id="edit-session-tags"
          options={tagOptions}
          value={selectedTags}
          form={formId}
          onValueChange={(value) => {
            setSelectedTags(value);
            markDirty();
          }}
        />
      </Field>
    </FieldGroup>
  );
}
