import { Client } from "@notionhq/client";
import type {
  PageObjectResponse,
  RichTextItemResponse,
} from "@notionhq/client/build/src/api-endpoints";

export const notion = new Client({ auth: process.env.NOTION_API_KEY });

// 데이터 소스 ID (Notion DB의 컬렉션 ID)
const DATA_SOURCE_ID = "189ea153-5e48-4889-92df-310753be25d9";

export type Member = {
  id: string;
  slug: string;
  name: string;
  studentId: string;
  department: string;
  part: string;
  cohort: number;
  leader: string;
  isExecutive: boolean;
  isActive: boolean;
  attendedOT: boolean;
  notionPageId: string;
};

function extractText(richText: RichTextItemResponse[]): string {
  return richText.map((t) => t.plain_text).join("");
}

function pageToMember(page: PageObjectResponse): Member {
  const props = page.properties;

  const get = (key: string) => props[key];

  const name =
    get("이름")?.type === "title"
      ? extractText((get("이름") as Extract<typeof props[string], { type: "title" }>).title)
      : "";

  const slug =
    get("슬러그")?.type === "rich_text"
      ? extractText((get("슬러그") as Extract<typeof props[string], { type: "rich_text" }>).rich_text)
      : "";

  const studentId =
    get("학번")?.type === "rich_text"
      ? extractText((get("학번") as Extract<typeof props[string], { type: "rich_text" }>).rich_text)
      : "";

  const department =
    get("학과")?.type === "rich_text"
      ? extractText((get("학과") as Extract<typeof props[string], { type: "rich_text" }>).rich_text)
      : "";

  const part =
    get("파트")?.type === "select"
      ? ((get("파트") as Extract<typeof props[string], { type: "select" }>).select?.name ?? "")
      : "";

  const cohort =
    get("기수")?.type === "number"
      ? ((get("기수") as Extract<typeof props[string], { type: "number" }>).number ?? 0)
      : 0;

  const leader =
    get("파트장")?.type === "rich_text"
      ? extractText((get("파트장") as Extract<typeof props[string], { type: "rich_text" }>).rich_text)
      : "";

  const isExecutive =
    get("임원")?.type === "checkbox"
      ? (get("임원") as Extract<typeof props[string], { type: "checkbox" }>).checkbox
      : false;

  const isActive =
    get("활동여부")?.type === "checkbox"
      ? (get("활동여부") as Extract<typeof props[string], { type: "checkbox" }>).checkbox
      : false;

  const attendedOT =
    get("OT참석")?.type === "checkbox"
      ? (get("OT참석") as Extract<typeof props[string], { type: "checkbox" }>).checkbox
      : false;

  return {
    id: page.id,
    slug,
    name,
    studentId,
    department,
    part,
    cohort,
    leader,
    isExecutive,
    isActive,
    attendedOT,
    notionPageId: page.id,
  };
}

export async function getAllMembers(): Promise<Member[]> {
  const response = await notion.dataSources.query({
    data_source_id: DATA_SOURCE_ID,
    sorts: [{ property: "기수", direction: "ascending" }],
  });

  return (response.results as PageObjectResponse[])
    .filter((p) => p.object === "page")
    .map(pageToMember);
}

export async function getMemberBySlug(slug: string): Promise<Member | null> {
  const response = await notion.dataSources.query({
    data_source_id: DATA_SOURCE_ID,
    filter: {
      property: "슬러그",
      rich_text: { equals: slug },
    },
  });

  const pages = response.results as PageObjectResponse[];
  if (pages.length === 0) return null;
  return pageToMember(pages[0]);
}

export async function getMemberByStudentId(studentId: string): Promise<Member | null> {
  const response = await notion.dataSources.query({
    data_source_id: DATA_SOURCE_ID,
    filter: {
      property: "학번",
      rich_text: { equals: studentId },
    },
  });

  const pages = response.results as PageObjectResponse[];
  if (pages.length === 0) return null;
  return pageToMember(pages[0]);
}

export async function getPageMarkdown(pageId: string): Promise<string> {
  const response = await notion.pages.retrieveMarkdown({ page_id: pageId });
  return response.markdown;
}

export async function updatePageMarkdown(pageId: string, content: string): Promise<void> {
  await notion.pages.updateMarkdown({
    page_id: pageId,
    type: "replace_content",
    replace_content: {
      new_str: content,
      allow_deleting_content: true,
    },
  });
}
