import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { RoadmapSection } from "@/components/home/roadmap-section";
import { ProjectsPreviewSection } from "@/components/home/projects-preview-section";
import { TracksSection } from "@/components/home/tracks-section";
import { TeamSection } from "@/components/home/team-section";
import { FloatingCTA } from "@/components/home/floating-cta";
import styles from "@/components/home/home.module.css";

export default function Home() {
  return (
    <div className={styles.page} data-page="home">
      <HeroSection />
      <AboutSection />
      <RoadmapSection />
      <ProjectsPreviewSection />
      <TracksSection />
      <TeamSection />
      <FloatingCTA />
    </div>
  );
}
