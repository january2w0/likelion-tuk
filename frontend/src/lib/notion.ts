import { Client } from "@notionhq/client";
import { cache } from "react";
import type {
  PageObjectResponse,
  RichTextItemResponse,
} from "@notionhq/client/build/src/api-endpoints";

// 1. 커스텀 Notion SDK 클라이언트 초기화
export const notion = new Client({ auth: process.env.NOTION_API_KEY });

// .env.local에는 Notion database id를 넣습니다. SDK v5는 row query에 data source id가 필요합니다.
const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID || "189ea153-5e48-4889-92df-310753be25d9";
let cachedDataSourceId: string | null = null;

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

// 2. 가독성을 높이고 안전하게 노션 프로퍼티를 파싱해오는 헬퍼 함수들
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

function getCheckbox(page: PageObjectResponse, key: string): boolean {
  const prop = page.properties[key];
  if (prop?.type === "checkbox") {
    return prop.checkbox ?? false;
  }
  return false;
}

async function getDataSourceId(): Promise<string> {
  if (cachedDataSourceId) return cachedDataSourceId;

  try {
    const database = await notion.databases.retrieve({
      database_id: NOTION_DATABASE_ID,
    });

    if ("data_sources" in database && database.data_sources.length > 0) {
      cachedDataSourceId = database.data_sources[0].id;
      return cachedDataSourceId;
    }

    throw new Error(`Notion database ${NOTION_DATABASE_ID} has no data sources.`);
  } catch (error) {
    try {
      await notion.dataSources.retrieve({
        data_source_id: NOTION_DATABASE_ID,
      });
      cachedDataSourceId = NOTION_DATABASE_ID;
      return cachedDataSourceId;
    } catch {
      throw error;
    }
  }
}

// 3. 노션 데이터소스 Row -> 서비스 Member 객체 매핑
function pageToMember(page: PageObjectResponse): Member {
  return {
    id: page.id,
    slug: getRichText(page, "슬러그"),
    name: getTitle(page, "이름"),
    studentId: getRichText(page, "학번"),
    department: getRichText(page, "학과"),
    part: getSelect(page, "파트"),
    cohort: getNumber(page, "기수"),
    leader: getRichText(page, "파트장"),
    isExecutive: getCheckbox(page, "임원"),
    isActive: getCheckbox(page, "활동여부"),
    attendedOT: getCheckbox(page, "OT참석"),
    notionPageId: page.id,
  };
}

// 4. 전체 멤버 가져오기 (커스텀 dataSources.query API 활용)
export async function getAllMembers(): Promise<Member[]> {
  const dataSourceId = await getDataSourceId();
  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    sorts: [{ property: "기수", direction: "ascending" }],
  });

  return (response.results as PageObjectResponse[])
    .filter((p) => p.object === "page")
    .map(pageToMember);
}

// 5. 슬러그로 멤버 가져오기
export const getMemberBySlug = cache(async (slug: string): Promise<Member | null> => {
  const dataSourceId = await getDataSourceId();
  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    filter: {
      property: "슬러그",
      rich_text: { equals: slug },
    },
  });

  const pages = response.results as PageObjectResponse[];
  if (pages.length === 0) return null;
  return pageToMember(pages[0]);
});

// 6. 학번으로 멤버 가져오기
export async function getMemberByStudentId(studentId: string): Promise<Member | null> {
  const dataSourceId = await getDataSourceId();
  const response = await notion.dataSources.query({
    data_source_id: dataSourceId,
    filter: {
      property: "학번",
      rich_text: { equals: studentId },
    },
  });

  const pages = response.results as PageObjectResponse[];
  if (pages.length === 0) return null;
  return pageToMember(pages[0]);
}

// 7. 마크다운 가져오기 (커스텀 pages.retrieveMarkdown API 활용)
export async function getPageMarkdown(pageId: string): Promise<string> {
  const response = await notion.pages.retrieveMarkdown({ page_id: pageId });
  return response.markdown;
}

// 8. 마크다운 업데이트하기 (커스텀 pages.updateMarkdown API 활용)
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
