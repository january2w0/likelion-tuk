import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { RoadmapSection } from "@/components/home/roadmap-section";
import { ProjectsPreviewSection } from "@/components/home/projects-preview-section";
import { TracksSection } from "@/components/home/tracks-section";
import { TeamSection } from "@/components/home/team-section";
import WaveBackground from "@/components/wave-background";
import { FloatingCTA } from "@/components/home/floating-cta";

export default function Home() {
  return (
    <div className="bg-[#08090d] relative overflow-hidden min-h-screen">
      <WaveBackground />

      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <RoadmapSection />
        <ProjectsPreviewSection />
        <TracksSection />
        <TeamSection />
      </div>

      {/* 스크롤 트리거형 프리미엄 플로팅 CTA */}
      <FloatingCTA />
    </div>
  );
}

