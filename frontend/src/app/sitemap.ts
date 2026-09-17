import type { MetadataRoute } from "next";

import {
  getCachedDocs,
  getCachedMembers,
  getCachedProjects,
  getCachedSessions,
} from "@/lib/notion-cache";
import { getSiteUrl } from "@/lib/site";

const staticRoutes = ["", "projects", "archive", "docs", "wiki"] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [docsResult, sessionsResult, projectsResult, membersResult] =
    await Promise.allSettled([
      getCachedDocs(),
      getCachedSessions(),
      getCachedProjects(),
      getCachedMembers(),
    ]);

  const entries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: getSiteUrl(path),
  }));

  if (docsResult.status === "fulfilled") {
    entries.push(
      ...docsResult.value.slice(1).filter((doc) => doc.slug).map((doc) => ({
        url: getSiteUrl(`docs/${encodeURIComponent(doc.slug)}`),
      })),
    );
  }

  if (sessionsResult.status === "fulfilled") {
    entries.push(
      ...sessionsResult.value.map((session) => ({
        url: getSiteUrl(`archive/${encodeURIComponent(session.id)}`),
      })),
    );
  }

  if (projectsResult.status === "fulfilled") {
    entries.push(
      ...projectsResult.value.map((project) => ({
        url: getSiteUrl(`projects/${encodeURIComponent(project.id)}`),
      })),
    );
  }

  if (membersResult.status === "fulfilled") {
    entries.push(
      ...membersResult.value
        .filter((member) => member.isActive && member.slug)
        .map((member) => ({
          url: getSiteUrl(`wiki/${encodeURIComponent(member.slug)}`),
        })),
    );
  }

  return entries;
}
