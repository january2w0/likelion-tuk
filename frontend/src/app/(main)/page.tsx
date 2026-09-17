import type { Metadata } from "next";
import { Suspense } from "react";
import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { RoadmapSection } from "@/components/home/roadmap-section";
import { ProjectsPreviewSection } from "@/components/home/projects-preview-section";
import { TracksSection } from "@/components/home/tracks-section";
import { TeamSection } from "@/components/home/team-section";
import { ClosingCtaSection } from "@/components/home/closing-cta-section";
import { FloatingCTA } from "@/components/home/floating-cta";
import styles from "@/components/home/home.module.css";
import {
  type Member,
  type NotionProject,
} from "@/lib/notion";
import { getCachedMembers, getCachedProjects } from "@/lib/notion-cache";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: [
    "한국공대 멋사",
    "멋사 한국공대",
    "멋쟁이사자처럼 한국공학대학교",
    "한국공학대학교 멋쟁이사자처럼",
  ],
  url: SITE_URL,
};

async function NotionSections() {
  const [projects, members] = await Promise.all([
    getCachedProjects().catch((error): NotionProject[] => {
      console.error("[home/projects]", error);
      return [];
    }),
    getCachedMembers().catch((error): Member[] => {
      console.error("[home/members]", error);
      return [];
    }),
  ]);
  const previewProjects = projects
    .filter((project) => project.image)
    .slice(0, 6)
    .map((project) => ({
      id: project.id,
      title: project.title,
      description: project.description,
      image: project.image!,
      tech: project.tags,
      cohort: project.year,
    }));

  return (
    <>
      <ProjectsPreviewSection projects={previewProjects} />
      <TracksSection />
      <TeamSection
        members={members
          .filter((member) => member.isActive && member.position !== "부원")
          .map(({ id, name, introduction, part, year, cohort, position }) => ({
            id,
            name,
            introduction,
            part,
            year,
            cohort,
            position,
          }))}
      />
    </>
  );
}

export default function Home() {
  return (
    <div className={styles.page} data-page="home" data-footer-tone="light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HeroSection />
      <AboutSection />
      <RoadmapSection />
      <Suspense fallback={null}>
        <NotionSections />
      </Suspense>
      <ClosingCtaSection />
      <FloatingCTA />
    </div>
  );
}
