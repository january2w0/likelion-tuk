import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { collectPaginatedAPI, isFullPage } from "@notionhq/client";
import ts from "typescript";
import { parseSessionFields, STUDY_TIME_OPTIONS } from "../src/lib/session-fields.ts";
import { getProjectImage } from "../src/lib/project-image.ts";

const valid = {
  title: "  함께 공부하기  ", cycleSemester: "2026 14기|1학기",
  scheduleDay: "월요일", scheduleStartTime: "19:00", scheduleEndTime: "20:00",
  studyTime: "주 1~2시간", capacity: "10", tags: "React", summary: "소개",
};
const form = (overrides = {}) => {
  const fields = new FormData();
  for (const [key, value] of Object.entries({ ...valid, ...overrides })) fields.set(key, value);
  return fields;
};
for (const mode of ["create", "update"]) {
  assert.deepEqual(parseSessionFields(form(), mode).value, {
    title: "함께 공부하기", cycle: "2026 14기", semester: "1학기",
    schedule: "월요일 19:00 - 20:00", studyTime: "주 1~2시간", capacity: 10,
    tags: ["React"], summary: "소개",
  });
  for (const invalid of [
    { title: " " }, { title: "a".repeat(101) }, { cycleSemester: "1학기" },
    { cycleSemester: "|1학기" }, { cycleSemester: "2026|3학기" }, { scheduleDay: "휴일" },
    { scheduleStartTime: "24:00" }, { scheduleEndTime: "20:60" },
    { studyTime: "invalid" }, { capacity: "0" }, { capacity: "101" },
    { capacity: "1.5" }, { capacity: "NaN" }, { tags: " " },
  ]) assert.equal(parseSessionFields(form(invalid), mode).error, "fields");
  for (const end of ["18:00", "19:00"]) {
    assert.equal(parseSessionFields(form({ scheduleEndTime: end }), mode).error, "schedule");
  }
  for (const capacity of ["1", "100"]) assert.ok(parseSessionFields(form({ capacity }), mode).value);
  assert.equal(parseSessionFields(undefined, mode).error, "fields");
}
const duplicateTags = form();
duplicateTags.append("tags", " React ");
assert.deepEqual(parseSessionFields(duplicateTags, "create").value.tags, ["React", "React"]);
assert.deepEqual(parseSessionFields(duplicateTags, "update").value.tags, ["React"]);
assert.equal(parseSessionFields(form({ summary: "a".repeat(301) }), "update").error, "fields");
assert.equal(parseSessionFields(form({ tags: "a".repeat(51) }), "update").error, "fields");
const tooManyTags = form();
for (let index = 0; index < 10; index++) tooManyTags.append("tags", `tag-${index}`);
assert.equal(parseSessionFields(tooManyTags, "update").error, "fields");

// Exercise the real data layer with two SDK query pages, without network or writes.
const source = readFileSync(new URL("../src/lib/notion.ts", import.meta.url), "utf8");
const requests = [];
const writes = [];
const fullPage = (id) => ({
  object: "page", id, url: `https://www.notion.so/${id}`,
  properties: {
    이름: { type: "title", title: [{ plain_text: id }] },
    제목: { type: "title", title: [{ plain_text: id }] },
    세션명: { type: "title", title: [{ plain_text: id }] },
    활동명: { type: "title", title: [{ plain_text: id }] },
    프로젝트명: { type: "title", title: [{ plain_text: id }] },
    상태: { type: "status", status: { name: "공개" } },
  },
});
const notion = {
  pages: {
    create: async (args) => { writes.push(args); return { id: "created" }; },
    update: async (args) => { writes.push(args); },
    updateMarkdown: async (args) => { writes.push(args); },
  },
  databases: { retrieve: async ({ database_id }) => ({ data_sources: [{ id: database_id }] }) },
  dataSources: { query: async (args) => {
    requests.push(args);
    if (args.page_size === 1) return { results: [fullPage("one")], has_more: false, next_cursor: null };
    return args.start_cursor
      ? { results: [fullPage("last"), { object: "page", id: "partial" }], has_more: false, next_cursor: null }
      : { results: Array.from({ length: 100 }, (_, index) => fullPage(`row-${index}`)), has_more: true, next_cursor: "next" };
  } },
};
const exports = {};
const dependencies = {
  "server-only": {},
  "@notionhq/client": { Client: class { constructor() { return notion; } }, collectPaginatedAPI, isFullPage },
  react: { cache: (fn) => fn },
  "@/lib/youtube": { getYouTubeVideoId: () => null },
  "@/lib/notion-markdown": { normalizeNotionMarkdown: (value) => value },
  "@/lib/session-fields": { STUDY_TIME_OPTIONS },
  "@/lib/project-image": { getProjectImage },
};
runInNewContext(ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, {
  exports, require: (id) => {
    assert.ok(id in dependencies, `Unexpected dependency: ${id}`);
    return dependencies[id];
  },
  process: { env: Object.fromEntries(["", "DOCS_", "SESSIONS_", "ACTIVITIES_", "APPLICATIONS_", "PROJECTS_"]
    .map((prefix) => [`NOTION_${prefix}DATABASE_ID`, prefix || "members"])) },
});
for (const name of ["getAllMembers", "getAllDocs", "getAllSessions", "getAllActivities", "getAllProjects"]) {
  requests.length = 0;
  const rows = await exports[name]();
  assert.equal(rows.length, 101, name);
  assert.ok(rows.some((row) => row.id === "last"), `${name} must include the next page`);
  for (const next of requests.filter((request) => request.start_cursor)) {
    const first = requests.find((request) => request.data_source_id === next.data_source_id && !request.start_cursor);
    assert.deepEqual({ ...next, start_cursor: undefined }, { ...first, start_cursor: undefined });
  }
}
requests.length = 0;
await exports.getEditableSessionDrafts("member", false);
assert.equal(requests[0].filter.and[1].relation.contains, "member");
assert.equal(await exports.countConfirmedSessionApplications("session"), 101);
requests.length = 0;
assert.equal(await exports.hasConfirmedSessionApplication("session", "member"), true);
assert.equal(requests.length, 1);
assert.equal(requests[0].page_size, 1);
for (const [member, expected] of [
  [null, false],
  [{ isActive: false, isExecutive: true, notionPageId: "mentor" }, false],
  [{ isActive: true, isExecutive: false, notionPageId: "other" }, false],
  [{ isActive: true, isExecutive: false, notionPageId: "mentor" }, true],
  [{ isActive: true, isExecutive: true, notionPageId: "other" }, true],
]) assert.equal(exports.canEditSession(member, { mentorId: "mentor" }), expected);

// Creation and editing must persist identical common fields, without editing ownership/status.
const details = parseSessionFields(form(), "update").value;
const expectedProperties = {
  세션명: { type: "title", title: [{ type: "text", text: { content: details.title } }] },
  "운영 회차": { type: "select", select: { name: details.cycle } },
  학기: { type: "select", select: { name: details.semester } },
  일정: { type: "rich_text", rich_text: [{ type: "text", text: { content: details.schedule } }] },
  "학습 시간": { type: "select", select: { name: details.studyTime } },
  정원: { type: "number", number: details.capacity },
  태그: { type: "multi_select", multi_select: [{ name: "React" }] },
};
assert.equal(await exports.createSessionDraft({ ...details, mentorId: "mentor", markdown: "# Body" }), "created");
assert.deepEqual(JSON.parse(JSON.stringify(writes.shift())), {
  parent: { type: "data_source_id", data_source_id: "SESSIONS_" },
  properties: {
    ...expectedProperties,
    팀장: { type: "relation", relation: [{ id: "mentor" }] },
    상태: { type: "status", status: { name: "초안" } },
  },
});
assert.deepEqual(JSON.parse(JSON.stringify(writes.shift())), {
  page_id: "created", type: "replace_content",
  replace_content: { new_str: "# Body", allow_deleting_content: true },
});
for (const summary of ["소개", ""]) {
  await exports.updateSessionDetails("created", { ...details, summary });
  assert.deepEqual(JSON.parse(JSON.stringify(writes.shift())), {
    page_id: "created",
    properties: {
      ...expectedProperties,
      요약: { type: "rich_text", rich_text: summary ? [{ type: "text", text: { content: summary } }] : [] },
    },
  });
}
assert.equal(writes.length, 0);
console.log("Data checks passed: session validation, pagination, permissions, counts and session write payloads.");
