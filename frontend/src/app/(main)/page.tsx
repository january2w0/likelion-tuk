import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { RoadmapSection } from "@/components/home/roadmap-section";
import { ProjectsPreviewSection } from "@/components/home/projects-preview-section";
import { TracksSection } from "@/components/home/tracks-section";
import { TeamSection } from "@/components/home/team-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <RoadmapSection />
      <ProjectsPreviewSection />
      <TracksSection />
      <TeamSection />
    </>
  );
}

