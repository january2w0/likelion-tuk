import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import {
  getAllActivities,
  getAllDocs,
  getAllMembers,
  getAllProjects,
  getAllSessions,
  getMemberByEmail,
  getPageMarkdown,
  getProjectById,
  getSessionById,
  getSessionTagOptions,
} from "@/lib/notion";

// Keep Notion reads cacheable during prerendering. Fresh Notion changes are
// pushed through the webhook tags; this five-minute window is only a fallback
// when a webhook is delayed or unavailable.
const notionCacheLife = { revalidate: 300 } as const;

async function getMembersFromCache() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-members");
  return getAllMembers();
}

async function getMemberBySlugFromCache(slug: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-members");
  return (await getMembersFromCache()).find((member) => member.slug === slug) ?? null;
}

async function getMemberMarkdownFromCache(pageId: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-members");
  return getPageMarkdown(pageId);
}

async function getDocsFromCache() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-docs");
  return getAllDocs();
}

async function getDocMarkdownFromCache(pageId: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-docs");
  return getPageMarkdown(pageId);
}

async function getSessionsFromCache() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-sessions");
  return getAllSessions();
}

async function getSessionByIdFromCache(pageId: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-sessions");
  return getSessionById(pageId);
}

async function getMemberByEmailFromCache(email: string) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-members");
  return getMemberByEmail(email);
}

async function getSessionTagOptionsFromCache() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-sessions");
  return getSessionTagOptions();
}

async function getActivitiesFromCache() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-activities");
  return getAllActivities();
}

async function getProjectsFromCache() {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-projects");
  return getAllProjects();
}

async function getProjectByIdFromCache(
  pageId: string,
  schemaVersion = "project-detail-v10",
) {
  "use cache";
  cacheLife(notionCacheLife);
  cacheTag("notion-projects", schemaVersion);
  return getProjectById(pageId);
}

export const getCachedMembers = getMembersFromCache;
export const getCachedMemberBySlug = getMemberBySlugFromCache;
export const getCachedMemberByEmail = getMemberByEmailFromCache;
export const getCachedMemberMarkdown = getMemberMarkdownFromCache;
export const getCachedDocs = getDocsFromCache;
export const getCachedDocMarkdown = getDocMarkdownFromCache;
export const getCachedSessions = getSessionsFromCache;
export const getCachedSessionById = getSessionByIdFromCache;
export const getCachedSessionTagOptions = getSessionTagOptionsFromCache;
export const getCachedActivities = getActivitiesFromCache;
export const getCachedProjects = getProjectsFromCache;
export const getCachedProjectById = getProjectByIdFromCache;
