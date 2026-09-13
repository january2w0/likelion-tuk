import type { MetadataRoute } from "next";

import {
  getCachedDocs,
  getCachedMembers,
  getCachedProjects,
  getCachedSessions,
} from "@/lib/notion-cache";

const SITE_URL = "https://likelion-tuk.org";

const staticRoutes: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/projects", changeFrequency: "weekly", priority: 0.9 },
  { path: "/archive", changeFrequency: "weekly", priority: 0.8 },
  { path: "/docs", changeFrequency: "monthly", priority: 0.8 },
  { path: "/wiki", changeFrequency: "monthly", priority: 0.7 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [docsResult, sessionsResult, projectsResult, membersResult] =
    await Promise.allSettled([
      getCachedDocs(),
      getCachedSessions(),
      getCachedProjects(),
      getCachedMembers(),
    ]);

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  if (docsResult.status === "fulfilled") {
    entries.push(
      ...docsResult.value.slice(1).filter((doc) => doc.slug).map((doc) => ({
        url: `${SITE_URL}/docs/${encodeURIComponent(doc.slug)}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    );
  }

  if (sessionsResult.status === "fulfilled") {
    entries.push(
      ...sessionsResult.value.map((session) => ({
        url: `${SITE_URL}/archive/${encodeURIComponent(session.id)}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    );
  }

  if (projectsResult.status === "fulfilled") {
    entries.push(
      ...projectsResult.value.map((project) => ({
        url: `${SITE_URL}/projects/${encodeURIComponent(project.id)}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    );
  }

  if (membersResult.status === "fulfilled") {
    entries.push(
      ...membersResult.value
        .filter((member) => member.isActive && member.slug)
        .map((member) => ({
          url: `${SITE_URL}/wiki/${encodeURIComponent(member.slug)}`,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        })),
    );
  }

  return entries;
}
