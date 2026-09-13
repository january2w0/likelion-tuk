export const SEMESTER_OPTIONS = ["1학기", "2학기"];
export const STUDY_TIME_OPTIONS = [
  "주 1시간 미만",
  "주 1~2시간",
  "주 2~3시간",
  "주 3~4시간",
  "주 4시간 이상",
];
export const WEEKDAY_OPTIONS = [
  "월요일",
  "화요일",
  "수요일",
  "목요일",
  "금요일",
  "토요일",
  "일요일",
];

const TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

export function parseSessionFields(
  fields: FormData | undefined,
  mode: "create" | "update",
) {
  const text = (key: string) => String(fields?.get(key) ?? "").trim();
  const title = text("title");
  const cycleSemester = text("cycleSemester");
  const separatorIndex = cycleSemester.lastIndexOf("|");
  const cycle = cycleSemester.slice(0, separatorIndex).trim();
  const semester = cycleSemester.slice(separatorIndex + 1).trim();
  const day = text("scheduleDay");
  const start = text("scheduleStartTime");
  const end = text("scheduleEndTime");
  const studyTime = text("studyTime");
  const capacity = Number(fields?.get("capacity") ?? 0);
  const summary = text("summary");
  const rawTags = (fields?.getAll("tags") ?? [])
    .map((tag) => String(tag).trim())
    .filter(Boolean);
  // Editing already deduplicates and limits tags; keep the draft creation contract.
  const tags = mode === "update" ? [...new Set(rawTags)] : rawTags;

  if (
    !fields
    || !title
    || title.length > 100
    || separatorIndex < 1
    || !cycle
    || !SEMESTER_OPTIONS.includes(semester)
    || !WEEKDAY_OPTIONS.includes(day)
    || !TIME_PATTERN.test(start)
    || !TIME_PATTERN.test(end)
    || !STUDY_TIME_OPTIONS.includes(studyTime)
    || !Number.isInteger(capacity)
    || capacity < 1
    || capacity > 100
    || !tags.length
    || (mode === "update" && (
      tags.length > 10 || tags.some((tag) => tag.length > 50) || summary.length > 300
    ))
  ) {
    return { error: "fields" } as const;
  }
  if (start >= end) return { error: "schedule" } as const;

  return {
    value: {
      title,
      cycle,
      semester,
      schedule: `${day} ${start} - ${end}`,
      studyTime,
      capacity,
      tags,
      summary,
    },
  } as const;
}
