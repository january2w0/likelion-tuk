import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import {
  getAllActivities,
  getAllDocs,
  getAllMembers,
  getAllProjects,
  getAllSessions,
  getMemberBySlug,
  getPageMarkdown,
  getProjectById,
  getSessionById,
} from "@/lib/notion";

const notionCacheLife = {
  revalidate: 300,
} as const;

export async function getCachedMembers() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-members");
  return getAllMembers();
}

export async function getCachedMemberBySlug(slug: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-members");
  return getMemberBySlug(slug);
}

export async function getCachedMemberMarkdown(pageId: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-members");
  return getPageMarkdown(pageId);
}

export async function getCachedDocs() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-docs");
  return getAllDocs();
}

export async function getCachedDocMarkdown(pageId: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-docs");
  return getPageMarkdown(pageId);
}

export async function getCachedSessions() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-sessions");
  return getAllSessions();
}

export async function getCachedSessionById(pageId: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-sessions");
  return getSessionById(pageId);
}

export async function getCachedActivities() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-activities");
  return getAllActivities();
}

export async function getCachedProjects() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-projects");
  return getAllProjects();
}

export async function getCachedProjectById(pageId: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-projects");
  return getProjectById(pageId);
}
