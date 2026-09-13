import "server-only";

import { Client, collectPaginatedAPI, isFullPage } from "@notionhq/client";
import { cache } from "react";
import type {
  PageObjectResponse,
  QueryDataSourceParameters,
  RichTextItemResponse,
} from "@notionhq/client/build/src/api-endpoints";

import { getYouTubeVideoId } from "@/lib/youtube";
import { normalizeNotionMarkdown } from "@/lib/notion-markdown";
import { STUDY_TIME_OPTIONS } from "@/lib/session-fields";

export const notion = new Client({ auth: process.env.NOTION_API_KEY });

// .env.local에는 Notion database id를 넣습니다. SDK v5는 row query에 data source id가 필요합니다.
const NOTION_DATABASE_ID =
  process.env.NOTION_DATABASE_ID || "099f6a73e1d28292aa6f813eb1570db4";
const NOTION_DOCS_DATABASE_ID = process.env.NOTION_DOCS_DATABASE_ID;
const NOTION_SESSIONS_DATABASE_ID = process.env.NOTION_SESSIONS_DATABASE_ID;
const NOTION_ACTIVITIES_DATABASE_ID = process.env.NOTION_ACTIVITIES_DATABASE_ID;
const NOTION_APPLICATIONS_DATABASE_ID =
  process.env.NOTION_APPLICATIONS_DATABASE_ID;
const NOTION_PROJECTS_DATABASE_ID = process.env.NOTION_PROJECTS_DATABASE_ID;
const cachedDataSourceIds = new Map<string, Promise<string>>();

export const MEMBER_POSITIONS = ["회장", "부회장", "운영진", "부원"] as const;
export type MemberPosition = (typeof MEMBER_POSITIONS)[number];

export type Member = {
  id: string;
  slug: string;
  name: string;
  email: string;
  github: string;
  studentId: string;
  department: string;
  introduction: string;
  part: string;
  year: number;
  cohort: number;
  position: MemberPosition;
  isExecutive: boolean;
  isActive: boolean;
  notionPageId: string;
};

export type NotionDoc = {
  id: string;
  title: string;
  slug: string;
  section: string;
  order: number;
  summary: string;
  markdown: string;
};

export type NotionDocMeta = Omit<NotionDoc, "markdown">;

export type NotionSession = {
  id: string;
  title: string;
  mentor: string;
  mentorId: string;
  cycle: string;
  schedule: string;
  studyTime: string;
  studyTimeLevel: number;
  capacity: number;
  tags: string[];
  bullets: string[];
  year: string;
  semester: string;
  status: "초안" | "공개" | "보관";
  applyStatus: "ready" | "open" | "closed";
  applyPeriod?: string;
  applyDeadline?: string;
  applyStartsAt?: string;
  applyDeadlineAt?: string;
};

export type NotionSessionDetail = NotionSession & {
  markdown: string;
};

export type NotionActivity = {
  id: string;
  title: string;
  categories: string[];
  yearSemester: string;
  description: string;
  images: string[];
};

export type NotionProject = {
  id: string;
  title: string;
  teamName: string;
  description: string;
  tags: string[];
  projectType: string;
  cycle: string;
  year: string;
  members: (Pick<Member, "id" | "slug" | "name"> & { role: "팀장" | "팀원" })[];
  images: string[];
  image?: string;
  github?: string;
  demo?: string;
  youtube?: string;
};

export type NotionProjectDetail = NotionProject & {
  markdown: string;
};

function extractText(richText: RichTextItemResponse[]): string {
  return richText.map((t) => t.plain_text).join("");
}

function getTitle(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key];
  if (prop?.type === "title") {
    return extractText(prop.title);
  }
  return "";
}

function getRichText(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key];
  if (prop?.type === "rich_text") {
    return extractText(prop.rich_text);
  }
  return "";
}

function getSelect(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key];
  if (prop?.type === "select") {
    return prop.select?.name ?? "";
  }
  return "";
}

function getNumber(page: PageObjectResponse, key: string): number {
  const prop = page.properties[key];
  if (prop?.type === "number") {
    return prop.number ?? 0;
  }
  return 0;
}

function getEmail(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key];
  return prop?.type === "email" ? (prop.email ?? "") : "";
}

function getCohort(page: PageObjectResponse): number {
  const match = getSelect(page, "가입 기수").match(/(\d+)기/);
  return match ? Number(match[1]) : 0;
}

function getMembershipYear(page: PageObjectResponse): number {
  const match = getSelect(page, "가입 기수").match(/^(\d{4})/);
  return match ? Number(match[1]) : 0;
}

function getCheckbox(page: PageObjectResponse, key: string): boolean {
  const prop = page.properties[key];
  if (prop?.type === "checkbox") {
    return prop.checkbox ?? false;
  }
  return false;
}

function getMemberPosition(page: PageObjectResponse): MemberPosition {
  const position = getSelect(page, "직책");
  if (MEMBER_POSITIONS.includes(position as MemberPosition)) {
    return position as MemberPosition;
  }
  return "부원";
}

function getMultiSelect(page: PageObjectResponse, key: string): string[] {
  const prop = page.properties[key];
  return prop?.type === "multi_select"
    ? prop.multi_select.map((item) => item.name)
    : [];
}

function getDateRange(page: PageObjectResponse, key: string) {
  const prop = page.properties[key];
  return prop?.type === "date" ? prop.date : null;
}

function getRelationId(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key];
  return prop?.type === "relation" ? (prop.relation[0]?.id ?? "") : "";
}

function getRelationIds(page: PageObjectResponse, key: string): string[] {
  const prop = page.properties[key];
  return prop?.type === "relation" ? prop.relation.map((item) => item.id) : [];
}

function getUrl(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key];
  return prop?.type === "url" ? (prop.url ?? "") : "";
}

function getStatus(page: PageObjectResponse, key: string): string {
  const prop = page.properties[key];
  return prop?.type === "status" ? (prop.status?.name ?? "") : "";
}

function getFiles(page: PageObjectResponse, key: string): string[] {
  const prop = page.properties[key];
  if (prop?.type !== "files") return [];
  return prop.files.flatMap((file) => {
    if (file.type === "external") return [file.external.url];
    if (file.type === "file") return [file.file.url];
    return [];
  });
}

function getDataSourceId(databaseId: string): Promise<string> {
  const cached = cachedDataSourceIds.get(databaseId);
  if (cached) return cached;

  const request = notion.databases.retrieve({ database_id: databaseId })
    .then((database) => {
      if ("data_sources" in database && database.data_sources.length > 0) {
        return database.data_sources[0].id;
      }
      throw new Error(`Notion database ${databaseId} has no data sources.`);
    })
    .catch(async (error) => {
      try {
        await notion.dataSources.retrieve({ data_source_id: databaseId });
        return databaseId;
      } catch {
        throw error;
      }
    })
    .catch((error) => {
      cachedDataSourceIds.delete(databaseId);
      throw error;
    });

  cachedDataSourceIds.set(databaseId, request);
  return request;
}

function pageToMember(page: PageObjectResponse): Member {
  const position = getMemberPosition(page);

  return {
    id: page.id,
    slug: getRichText(page, "슬러그"),
    name: getTitle(page, "이름"),
    email: getEmail(page, "노션 계정"),
    github: getUrl(page, "깃허브 링크"),
    studentId: String(getNumber(page, "학번") || ""),
    department: getRichText(page, "학과"),
    introduction: getRichText(page, "운영진 소개"),
    part: getSelect(page, "파트"),
    year: getMembershipYear(page),
    cohort: getCohort(page),
    position,
    isExecutive: position !== "부원",
    isActive: getCheckbox(page, "활동여부"),
    notionPageId: page.id,
  };
}

export const getAllMembers = cache(async (): Promise<Member[]> => {
  const dataSourceId = await getDataSourceId(NOTION_DATABASE_ID);
  const pages = await queryPages({
    data_source_id: dataSourceId,
    sorts: [{ property: "가입 기수", direction: "ascending" }],
  });

  return pages.map(pageToMember);
});

// Google OAuth 로그인은 Notion 회원 DB의 노션 계정을 허용 목록으로 사용합니다.
export async function getMemberByEmail(email: string): Promise<Member | null> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) return null;

  const dataSourceId = await getDataSourceId(NOTION_DATABASE_ID);
  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    page_size: 1,
    filter: {
      property: "노션 계정",
      email: { equals: normalizedEmail },
    },
  });

  const page = response.results
    .map(asPage)
    .find((item): item is PageObjectResponse => item !== null);
  return page ? pageToMember(page) : null;
}

export async function getPageMarkdown(pageId: string): Promise<string> {
  const response = await notion.pages.retrieveMarkdown({ page_id: pageId });
  return normalizeNotionMarkdown(response.markdown);
}

export async function updatePageMarkdown(
  pageId: string,
  content: string,
): Promise<void> {
  await notion.pages.updateMarkdown({
    page_id: pageId,
    type: "replace_content",
    replace_content: {
      new_str: content,
      allow_deleting_content: true,
    },
  });
}

function requiredDatabaseId(value: string | undefined, name: string): string {
  if (!value) throw new Error(`${name} is not configured.`);
  return value;
}

function asPage(value: unknown): PageObjectResponse | null {
  return value &&
    typeof value === "object" &&
    "object" in value &&
    value.object === "page" &&
    "properties" in value
    ? (value as PageObjectResponse)
    : null;
}

async function queryPages(args: QueryDataSourceParameters): Promise<PageObjectResponse[]> {
  return (await collectPaginatedAPI(notion.dataSources.query, args)).filter(isFullPage);
}

function normalizeStudyTime(value: string): string {
  return value.replace(/^주(?=\d)/, "주 ");
}

function getStudyTimeLevel(value: string): number {
  return STUDY_TIME_OPTIONS.indexOf(value) + 1;
}

function sessionFromPage(
  page: PageObjectResponse,
  memberNames: Map<string, string>,
): NotionSession {
  const cycle = getSelect(page, "운영 회차");
  const mentorId = getRelationId(page, "팀장");
  const summary = getRichText(page, "요약");
  const studyTime = normalizeStudyTime(getSelect(page, "학습 시간"));
  const applicationPeriod = getDateRange(page, "신청 기간");
  // 기존 단일 마감일은 종료일로 유지하고, 새 범위부터 시작·종료일을 모두 사용합니다.
  const applyStartsAt = applicationPeriod?.end
    ? applicationPeriod.start
    : undefined;
  const applyDeadlineAt = applicationPeriod?.end ?? applicationPeriod?.start;
  const startTimestamp = applyStartsAt ? Date.parse(applyStartsAt) : Number.NaN;
  const deadlineTimestamp = applyDeadlineAt
    ? Date.parse(applyDeadlineAt)
    : Number.NaN;
  const now = Date.now();
  const applyStatus: NotionSession["applyStatus"] =
    !Number.isFinite(deadlineTimestamp) || now > deadlineTimestamp
      ? "closed"
      : Number.isFinite(startTimestamp) && now < startTimestamp
        ? "ready"
        : "open";
  return {
    id: page.id,
    title: getTitle(page, "세션명"),
    mentor: memberNames.get(mentorId) ?? "",
    mentorId,
    cycle,
    schedule: getRichText(page, "일정"),
    studyTime,
    studyTimeLevel: getStudyTimeLevel(studyTime),
    capacity: getNumber(page, "정원"),
    tags: getMultiSelect(page, "태그"),
    bullets: summary ? [summary] : [],
    year: cycle.match(/^\d{4}/)?.[0] ?? "",
    semester: getSelect(page, "학기"),
    status: (getStatus(page, "상태") || "초안") as NotionSession["status"],
    applyStatus,
    applyPeriod: formatApplicationPeriod(applyStartsAt, applyDeadlineAt),
    applyDeadline: formatDateTime(applyDeadlineAt),
    applyStartsAt,
    applyDeadlineAt,
  };
}

function formatDateTime(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
  if (!match) return value;
  return `${match[1]}.${match[2]}.${match[3]}${match[4] ? ` ${match[4]}:${match[5]}` : ""}`;
}

function formatApplicationPeriod(
  start: string | undefined,
  end: string | undefined,
) {
  const formattedEnd = formatDateTime(end);
  if (!formattedEnd) return undefined;
  const formattedStart = formatDateTime(start);
  return formattedStart
    ? `${formattedStart} – ${formattedEnd}`
    : `~ ${formattedEnd}`;
}

export async function getAllDocs(): Promise<NotionDocMeta[]> {
  const dataSourceId = await getDataSourceId(
    requiredDatabaseId(NOTION_DOCS_DATABASE_ID, "NOTION_DOCS_DATABASE_ID"),
  );
  const pages = await queryPages({
    data_source_id: dataSourceId,
    page_size: 100,
    filter: { property: "상태", status: { equals: "공개" } },
  });
  const docs = pages.map((page) => ({
    id: page.id,
    title: getTitle(page, "제목"),
    slug: getRichText(page, "슬러그"),
    section: getSelect(page, "섹터"),
    order: getNumber(page, "순서"),
    summary: getRichText(page, "요약"),
  }));
  const sectionOrder = [
    "시작하기",
    "기획·디자인",
    "프론트엔드",
    "백엔드 (Django)",
    "백엔드 (Spring Boot)",
  ];
  return docs.sort(
    (a, b) =>
      sectionOrder.indexOf(a.section) - sectionOrder.indexOf(b.section) ||
      a.order - b.order,
  );
}

async function querySessions(filter: QueryDataSourceParameters["filter"]): Promise<NotionSession[]> {
  const dataSourceId = await getDataSourceId(
    requiredDatabaseId(NOTION_SESSIONS_DATABASE_ID, "NOTION_SESSIONS_DATABASE_ID"),
  );
  const [pages, members] = await Promise.all([
    queryPages({ data_source_id: dataSourceId, page_size: 100, filter }),
    getAllMembers(),
  ]);
  const memberNames = new Map(members.map((member) => [member.notionPageId, member.name]));
  return pages
    .filter((page) => Boolean(getTitle(page, "세션명")))
    .map((page) => sessionFromPage(page, memberNames))
    .sort((a, b) => b.year.localeCompare(a.year) || a.semester.localeCompare(b.semester));
}

export async function getAllSessions(): Promise<NotionSession[]> {
  return querySessions({ property: "상태", status: { equals: "공개" } });
}

export async function getEditableSessionDrafts(
  memberId: string,
  canEditAll: boolean,
): Promise<NotionSession[]> {
  return querySessions(canEditAll
    ? { property: "상태", status: { equals: "초안" } }
    : { and: [
        { property: "상태", status: { equals: "초안" } },
        { property: "팀장", relation: { contains: memberId } },
      ] });
}

export function canEditSession(
  member: Member | null,
  session: Pick<NotionSession, "mentorId">,
): boolean {
  return Boolean(
    member?.isActive &&
    (member.isExecutive || member.notionPageId === session.mentorId),
  );
}

export async function createSessionDraft({
  title,
  cycle,
  semester,
  mentorId,
  tags,
  schedule,
  studyTime,
  capacity,
  markdown,
}: {
  title: string;
  cycle: string;
  semester: string;
  mentorId: string;
  tags: string[];
  schedule: string;
  studyTime: string;
  capacity: number;
  markdown: string;
}): Promise<string> {
  const dataSourceId = await getDataSourceId(
    requiredDatabaseId(
      NOTION_SESSIONS_DATABASE_ID,
      "NOTION_SESSIONS_DATABASE_ID",
    ),
  );
  const page = await notion.pages.create({
    parent: { type: "data_source_id", data_source_id: dataSourceId },
    properties: {
      세션명: {
        type: "title",
        title: [{ type: "text", text: { content: title } }],
      },
      "운영 회차": { type: "select", select: { name: cycle } },
      학기: { type: "select", select: { name: semester } },
      팀장: { type: "relation", relation: [{ id: mentorId }] },
      태그: {
        type: "multi_select",
        multi_select: tags.map((name) => ({ name })),
      },
      일정: {
        type: "rich_text",
        rich_text: [{ type: "text", text: { content: schedule } }],
      },
      "학습 시간": { type: "select", select: { name: studyTime } },
      정원: { type: "number", number: capacity },
      상태: { type: "status", status: { name: "초안" } },
    },
  });
  await updatePageMarkdown(page.id, markdown);
  return page.id;
}

export async function updateSessionDetails(
  pageId: string,
  details: {
    title: string;
    cycle: string;
    semester: string;
    schedule: string;
    studyTime: string;
    capacity: number;
    tags: string[];
    summary: string;
  },
): Promise<void> {
  await notion.pages.update({
    page_id: pageId,
    properties: {
      세션명: {
        type: "title",
        title: [{ type: "text", text: { content: details.title } }],
      },
      "운영 회차": { type: "select", select: { name: details.cycle } },
      학기: { type: "select", select: { name: details.semester } },
      일정: {
        type: "rich_text",
        rich_text: [{ type: "text", text: { content: details.schedule } }],
      },
      "학습 시간": { type: "select", select: { name: details.studyTime } },
      정원: { type: "number", number: details.capacity },
      태그: {
        type: "multi_select",
        multi_select: details.tags.map((name) => ({ name })),
      },
      요약: {
        type: "rich_text",
        rich_text: details.summary
          ? [{ type: "text", text: { content: details.summary } }]
          : [],
      },
    },
  });
}

export async function updateSessionStatus(
  pageId: string,
  status: NotionSession["status"],
): Promise<void> {
  await notion.pages.update({
    page_id: pageId,
    properties: {
      상태: { type: "status", status: { name: status } },
    },
  });
}

export async function archiveSession(pageId: string): Promise<void> {
  await notion.pages.update({ page_id: pageId, archived: true });
}

export const getSessionById = cache(
  async (pageId: string): Promise<NotionSessionDetail | null> => {
    let page: PageObjectResponse;
    try {
      const response = await notion.pages.retrieve({ page_id: pageId });
      const parsed = asPage(response);
      if (!parsed) return null;
      page = parsed;
    } catch {
      return null;
    }
    const memberId = getRelationId(page, "팀장");
    const [memberResponse, markdown] = await Promise.all([
      memberId ? notion.pages.retrieve({ page_id: memberId }) : null,
      getPageMarkdown(page.id),
    ]);
    const memberPage = memberResponse ? asPage(memberResponse) : null;
    const memberNames = new Map(
      memberPage ? [[memberId, getTitle(memberPage, "이름")]] : [],
    );
    return {
      ...sessionFromPage(page, memberNames),
      markdown,
    };
  },
);

export async function hasConfirmedSessionApplication(
  sessionId: string,
  memberId: string,
): Promise<boolean> {
  const dataSourceId = await getDataSourceId(
    requiredDatabaseId(
      NOTION_APPLICATIONS_DATABASE_ID,
      "NOTION_APPLICATIONS_DATABASE_ID",
    ),
  );
  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    page_size: 1,
    filter: {
      and: [
        { property: "세션", relation: { contains: sessionId } },
        { property: "신청자", relation: { contains: memberId } },
        { property: "상태", status: { equals: "확정" } },
      ],
    },
  });
  return response.results.length > 0;
}

export async function countConfirmedSessionApplications(
  sessionId: string,
): Promise<number> {
  const dataSourceId = await getDataSourceId(
    requiredDatabaseId(
      NOTION_APPLICATIONS_DATABASE_ID,
      "NOTION_APPLICATIONS_DATABASE_ID",
    ),
  );
  const pages = await queryPages({
    data_source_id: dataSourceId,
    page_size: 100,
    filter: {
      and: [
        { property: "세션", relation: { contains: sessionId } },
        { property: "상태", status: { equals: "확정" } },
      ],
    },
  });
  return pages.length;
}

export async function createConfirmedSessionApplication({
  sessionId,
  sessionTitle,
  memberId,
  memberName,
}: {
  sessionId: string;
  sessionTitle: string;
  memberId: string;
  memberName: string;
}): Promise<void> {
  const dataSourceId = await getDataSourceId(
    requiredDatabaseId(
      NOTION_APPLICATIONS_DATABASE_ID,
      "NOTION_APPLICATIONS_DATABASE_ID",
    ),
  );
  await notion.pages.create({
    parent: { type: "data_source_id", data_source_id: dataSourceId },
    properties: {
      "신청 기록": {
        type: "title",
        title: [
          {
            type: "text",
            text: { content: `${memberName} → ${sessionTitle}` },
          },
        ],
      },
      세션: { type: "relation", relation: [{ id: sessionId }] },
      신청자: { type: "relation", relation: [{ id: memberId }] },
      상태: { type: "status", status: { name: "확정" } },
    },
  });
}

export async function getAllActivities(): Promise<NotionActivity[]> {
  const dataSourceId = await getDataSourceId(
    requiredDatabaseId(
      NOTION_ACTIVITIES_DATABASE_ID,
      "NOTION_ACTIVITIES_DATABASE_ID",
    ),
  );
  const pages = await queryPages({
    data_source_id: dataSourceId,
    page_size: 100,
    filter: { property: "상태", status: { equals: "공개" } },
  });
  return pages
    .filter((page) => Boolean(getTitle(page, "활동명")))
    .map((page) => ({
      id: page.id,
      title: getTitle(page, "활동명"),
      categories: getMultiSelect(page, "활동 유형"),
      yearSemester: getSelect(page, "활동 학기"),
      description: getRichText(page, "설명"),
      images: getFiles(page, "파일과 미디어"),
    }))
    .sort((a, b) => b.yearSemester.localeCompare(a.yearSemester));
}

function projectFromPage(
  page: PageObjectResponse,
  members: Map<string, Pick<Member, "id" | "slug" | "name">>,
): NotionProject {
  const cycle = getSelect(page, "운영 회차");
  const projectType =
    getSelect(page, "프로젝트 유형") ||
    getMultiSelect(page, "프로젝트 유형")[0] ||
    getSelect(page, "유형") ||
    getMultiSelect(page, "유형")[0] ||
    "";
  const leaderIds = new Set(getRelationIds(page, "팀장"));
  const mediaFiles = getFiles(page, "대표 이미지");
  const youtubeUrl =
    getUrl(page, "유튜브 링크") ||
    getFiles(page, "유튜브 링크").find((url) => getYouTubeVideoId(url)) ||
    mediaFiles.find((url) => getYouTubeVideoId(url));
  const images = mediaFiles.filter((url) => !getYouTubeVideoId(url));
  return {
    id: page.id,
    title: getTitle(page, "프로젝트명"),
    teamName: getRichText(page, "팀명"),
    description: getRichText(page, "한 줄 소개"),
    tags: getMultiSelect(page, "사용 기술"),
    projectType,
    cycle,
    year: cycle.match(/^\d{4}/)?.[0] ?? "",
    members: [
      ...new Set([
        ...getRelationIds(page, "팀장"),
        ...getRelationIds(page, "참여 멤버"),
      ]),
    ]
      .map((id) => members.get(id))
      .filter((member): member is Pick<Member, "id" | "slug" | "name"> =>
        Boolean(member),
      )
      .map((member) => ({
        ...member,
        role: leaderIds.has(member.id) ? ("팀장" as const) : ("팀원" as const),
      })),
    images,
    image: images[0],
    github: getUrl(page, "GitHub") || undefined,
    demo: getUrl(page, "데모") || undefined,
    youtube: youtubeUrl || undefined,
  };
}

export async function getAllProjects(): Promise<NotionProject[]> {
  const dataSourceId = await getDataSourceId(
    requiredDatabaseId(
      NOTION_PROJECTS_DATABASE_ID,
      "NOTION_PROJECTS_DATABASE_ID",
    ),
  );
  const [pages, members] = await Promise.all([
    queryPages({
      data_source_id: dataSourceId,
      page_size: 100,
      filter: { property: "상태", status: { equals: "공개" } },
    }),
    getAllMembers(),
  ]);
  const memberMap = new Map(
    members.map(({ id, slug, name }) => [id, { id, slug, name }] as const),
  );
  return pages
    .filter((page) => Boolean(getTitle(page, "프로젝트명")))
    .map((page) => projectFromPage(page, memberMap))
    .sort(
      (a, b) =>
        b.year.localeCompare(a.year) || a.title.localeCompare(b.title, "ko"),
    );
}

export const getProjectById = cache(
  async (pageId: string): Promise<NotionProjectDetail | null> => {
    let page: PageObjectResponse;
    try {
      const response = await notion.pages.retrieve({ page_id: pageId });
      const parsed = asPage(response);
      if (!parsed || getStatus(parsed, "상태") !== "공개") return null;
      page = parsed;
    } catch {
      return null;
    }

    const [memberPages, markdown] = await Promise.all([
      getAllMembers(),
      getPageMarkdown(page.id),
    ]);
    const members = new Map(
      memberPages.map(({ id, slug, name }) => [id, { id, slug, name }] as const),
    );

    return {
      ...projectFromPage(page, members),
      markdown,
    };
  },
);
