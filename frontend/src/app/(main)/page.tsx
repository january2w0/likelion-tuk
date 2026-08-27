import { Suspense } from "react";
import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { RoadmapSection } from "@/components/home/roadmap-section";
import { ProjectsPreviewSection } from "@/components/home/projects-preview-section";
import { TracksSection } from "@/components/home/tracks-section";
import { TeamSection } from "@/components/home/team-section";
import { FloatingCTA } from "@/components/home/floating-cta";
import styles from "@/components/home/home.module.css";
import {
  type Member,
  type NotionProject,
} from "@/lib/notion";
import { getCachedMembers, getCachedProjects } from "@/lib/notion-cache";

async function ProjectSection() {
  const projects = await getCachedProjects().catch((error): NotionProject[] => {
    console.error("[home/projects]", error);
    return [];
  });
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

  return <ProjectsPreviewSection projects={previewProjects} />;
}

async function TeamDirectory() {
  const members = await getCachedMembers().catch((error): Member[] => {
    console.error("[home/members]", error);
    return [];
  });

  return (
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
  );
}

export default function Home() {
  return (
    <div className={styles.page} data-page="home">
      <HeroSection />
      <AboutSection />
      <Suspense fallback={null}>
        <ProjectSection />
      </Suspense>
      <RoadmapSection />
      <TracksSection />
      <Suspense fallback={null}>
        <TeamDirectory />
      </Suspense>
      <FloatingCTA />
    </div>
  );
}
