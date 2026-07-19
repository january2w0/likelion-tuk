import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./home.module.css";

const tracks = [
  {
    code: "PM",
    name: "기획",
    english: "Product Management",
    description: "사용자의 문제를 발견하고, 팀이 실행할 수 있는 제품의 방향과 우선순위를 설계합니다.",
    skills: ["Research", "Strategy", "Agile"],
    href: "/docs/pm",
  },
  {
    code: "UX",
    name: "디자인",
    english: "Product Design",
    description: "관찰과 프로토타이핑을 바탕으로 사용하기 쉽고 기억에 남는 경험을 만듭니다.",
    skills: ["UX/UI", "Figma", "System"],
    href: "/docs/design",
  },
  {
    code: "FE",
    name: "프론트엔드",
    english: "Frontend Development",
    description: "디자인과 데이터를 연결해 빠르고 안정적인 사용자 인터페이스를 구현합니다.",
    skills: ["React", "Next.js", "TypeScript"],
    href: "/docs/frontend",
  },
  {
    code: "BE",
    name: "백엔드",
    english: "Backend Development",
    description: "서비스의 데이터와 비즈니스 로직을 안전하게 지탱하는 서버 구조를 설계합니다.",
    skills: ["API", "Database", "Cloud"],
    href: "/docs/backend",
  },
];

export function TracksSection() {
  return (
    <section id="tracks" className={styles.tracks} aria-labelledby="tracks-title">
      <div className={styles.sectionFrame}>
        <header className={styles.trackHeader}>
          <h2 id="tracks-title">
            서로 다른 전문성,
            <br />
            <span>하나의 제품.</span>
          </h2>
          <p>
            네 개의 트랙은 따로 배우고 함께 만듭니다. 역할의 경계를 이해하는
            사람이 더 좋은 협업을 시작할 수 있으니까요.
          </p>
        </header>

        <div className={styles.trackGrid}>
          {tracks.map((track, index) => (
            <article
              key={track.code}
              className={styles.trackCard}
              style={{ "--track-index": index } as React.CSSProperties}
            >
              <div className={styles.trackGlyph} aria-hidden="true">
                {track.code}
              </div>
              <div className={styles.trackMeta}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{track.english}</span>
              </div>
              <h3>{track.name}</h3>
              <p>{track.description}</p>
              <ul className={styles.trackSkills} aria-label={`${track.name} 주요 학습 영역`}>
                {track.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <Link href={track.href} aria-label={`${track.name} 트랙 자세히 보기`}>
                커리큘럼 보기 <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
