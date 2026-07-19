"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./home.module.css";

const teamMembers = [
  // ==========================================
  // 2026년 운영진 (14기 - 9인)
  // ==========================================
  {
    year: "2026",
    name: "김대표",
    role: "대표 / General Director",
    cohort: "14기",
    message: "새로운 2026년, 한계를 돌파하는 창의적인 도전과 성장의 여정을 시작합니다.",
    avatar: "KD",
  },
  {
    year: "2026",
    name: "이부대표",
    role: "부대표 / Vice Director",
    cohort: "14기",
    message: "혁신은 작은 도전에서 출발합니다. 언제나 여러분 곁에서 최고의 파트너가 되겠습니다.",
    avatar: "LB",
  },
  {
    year: "2026",
    name: "박기획",
    role: "기획 리드 / Product Manager Lead",
    cohort: "14기",
    message: "아이디어를 살아 움직이는 스펙으로 도출하고, 팀이 나아갈 명확한 마일스톤을 제시합니다.",
    avatar: "PG",
  },
  {
    year: "2026",
    name: "최디자인",
    role: "디자인 리드 / Product Design Lead",
    cohort: "14기",
    message: "유저의 행동 심리를 설계하고, 화려함보다 사용성 높은 정제된 가이드라인을 그립니다.",
    avatar: "CD",
  },
  {
    year: "2026",
    name: "정프론트",
    role: "프론트엔드 리드 / Frontend Lead",
    cohort: "14기",
    message: "Next.js 16과 마이크로 모션의 정교한 접합으로, 최상의 웹 브라우징 쾌감을 제공합니다.",
    avatar: "JP",
  },
  {
    year: "2026",
    name: "강백엔드",
    role: "백엔드 리드 / Backend Lead",
    cohort: "14기",
    message: "대용량 동시 요청도 버텨내는 강력한 서버 노드와 안전한 보안 인프라를 전담 구축합니다.",
    avatar: "KB",
  },
  {
    year: "2026",
    name: "성홍보",
    role: "홍보팀장 / Marketing & PR Lead",
    cohort: "14기",
    message: "LIKELION TUK의 찬란한 순간과 가치를 담은 스토리를 카드뉴스와 미디어로 널리 전파합니다.",
    avatar: "SH",
  },
  {
    year: "2026",
    name: "유교육F",
    role: "프론트엔드 교육팀장 / Frontend Mentor",
    cohort: "14기",
    message: "부원 한 분 한 분이 코딩의 재미를 깨닫고 스스로 성장할 수 있도록 끝까지 함께 달리겠습니다.",
    avatar: "YF",
  },
  {
    year: "2026",
    name: "도교육B",
    role: "백엔드 교육팀장 / Backend Mentor",
    cohort: "14기",
    message: "복잡한 데이터의 흐름과 기초 아키텍처 이론을 비전공자도 쉽게 깨우치도록 정성껏 서포트합니다.",
    avatar: "DB",
  },
  // ==========================================
  // 2025년 운영진 (13기 - 9인)
  // ==========================================
  {
    year: "2025",
    name: "윤대표",
    role: "대표 / General Director",
    cohort: "13기",
    message: "전 부원이 가치 있는 프로토타입을 배출하고 함께 협업하는 멋진 상생 생태계를 구축합니다.",
    avatar: "YD",
  },
  {
    year: "2025",
    name: "한부대표",
    role: "부대표 / Vice Director",
    cohort: "13기",
    message: "동료들의 실패가 가장 위대한 배움의 씨앗이 되도록 곁에서 든든하게 보호하고 격려하겠습니다.",
    avatar: "HB",
  },
  {
    year: "2025",
    name: "신기획",
    role: "기획 리드 / Product Manager Lead",
    cohort: "13기",
    message: "사용자 분석 리서치를 통해 비즈니스의 진짜 문제점을 타격하는 명쾌한 제품 전략을 정의합니다.",
    avatar: "SG",
  },
  {
    year: "2025",
    name: "임디자인",
    role: "디자인 리드 / Product Design Lead",
    cohort: "13기",
    message: "Figma를 통한 고성능 프로토타이핑과 재사용성 높은 정교한 디자인 시스템을 구축 및 배포합니다.",
    avatar: "ID",
  },
  {
    year: "2025",
    name: "최프론트",
    role: "프론트엔드 리드 / Frontend Lead",
    cohort: "13기",
    message: "React와 정교한 모션 토큰을 유기적으로 결합하여, 유저에게 감동을 주는 고품격 화면을 설계합니다.",
    avatar: "CF",
  },
  {
    year: "2025",
    name: "정백엔드",
    role: "백엔드 리드 / Backend Lead",
    cohort: "13기",
    message: "탄탄하고 결함 없는 데이터베이스 아키텍처로 거대하고 안정적인 핵심 비즈니스 로직을 서빙합니다.",
    avatar: "JB",
  },
  {
    year: "2025",
    name: "민마케팅",
    role: "홍보팀장 / Marketing & PR Lead",
    cohort: "13기",
    message: "감각적인 비주얼 스토리텔링과 브랜딩 기획으로 LIKELION TUK의 사회적 영향력을 확장합니다.",
    avatar: "MM",
  },
  {
    year: "2025",
    name: "신교육F",
    role: "프론트엔드 교육팀장 / Frontend Mentor",
    cohort: "13기",
    message: "자신만의 토이 프로젝트를 스스로 온전히 완성해내는 짜릿한 기쁨을 함께 나누어 드리겠습니다.",
    avatar: "SF",
  },
  {
    year: "2025",
    name: "황교육B",
    role: "백엔드 교육팀장 / Backend Mentor",
    cohort: "13기",
    message: "서버 배포의 막연한 두려움을 지워내고, 클라우드 아키텍처 설계의 재미를 1:1로 지도합니다.",
    avatar: "HB",
  },
  // ==========================================
  // 2024년 운영진 (12기 - 9인)
  // ==========================================
  {
    year: "2024",
    name: "조대표",
    role: "대표 / General Director",
    cohort: "12기",
    message: "학업과 현업의 경계를 가볍게 허물고, 실전 협업 프로젝트를 통해 최고의 인재를 육성합니다.",
    avatar: "JD",
  },
  {
    year: "2024",
    name: "서부대표",
    role: "부대표 / Vice Director",
    cohort: "12기",
    message: "혼자 가면 빨리 가지만 함께 가면 더 멀리 갑니다. 부원 모두의 완주를 위해 묵묵히 뜁니다.",
    avatar: "SD",
  },
  {
    year: "2024",
    name: "송기획",
    role: "기획 리드 / Product Manager Lead",
    cohort: "12기",
    message: "기획은 비즈니스의 작은 씨앗을 심는 과정입니다. 사용자 목소리를 데이터와 사양서로 명확히 증명합니다.",
    avatar: "SK",
  },
  {
    year: "2024",
    name: "권디자인",
    role: "디자인 리드 / Product Design Lead",
    cohort: "12기",
    message: "심플하고 직관적인 UI 가이드를 제시하여 개발자와 사용자 모두가 편안한 최적의 밸런스를 맞춥니다.",
    avatar: "GD",
  },
  {
    year: "2024",
    name: "강프론트",
    role: "프론트엔드 리드 / Frontend Lead",
    cohort: "12기",
    message: "기본에 충실한 표준 구조가 언제나 가장 강력합니다. 시각적 접근성과 안전한 성능에 집중합니다.",
    avatar: "KP",
  },
  {
    year: "2024",
    name: "윤백엔드",
    role: "백엔드 리드 / Backend Lead",
    cohort: "12기",
    message: "시스템 성능 극대화 및 미세 쿼리 튜닝 작업을 전담하여, 부하 트래픽 시 지연 없는 운영을 제공합니다.",
    avatar: "YB",
  },
]

const years = ["2026", "2025", "2024"];
const departmentGroups = [
  { key: "PRODUCT", name: "제품", english: "Product", description: "문제를 정의하고 경험을 설계" },
  { key: "DEVELOPMENT", name: "개발", english: "Development", description: "제품을 안정적인 코드로 구현" },
  { key: "EDUCATION", name: "교육", english: "Education", description: "배움의 리듬과 완주를 지원" },
  { key: "COMMUNITY", name: "커뮤니티", english: "Community", description: "활동의 가치와 연결을 확장" },
] as const;

type DepartmentKey = "DIRECTORS" | (typeof departmentGroups)[number]["key"];

function getDepartment(role: string): DepartmentKey {
  if (role.includes("Director")) return "DIRECTORS";
  if (role.includes("Product")) return "PRODUCT";
  if (role.includes("Frontend Lead") || role.includes("Backend Lead")) return "DEVELOPMENT";
  if (role.includes("Mentor")) return "EDUCATION";
  return "COMMUNITY";
}

function getKoreanRole(role: string) {
  return role.split(" / ")[0];
}

export function TeamSection() {
  const [activeYear, setActiveYear] = useState("2026");
  const [activeMemberName, setActiveMemberName] = useState(teamMembers[0].name);

  const yearMembers = teamMembers.filter((member) => member.year === activeYear);
  const activeMember =
    yearMembers.find((member) => member.name === activeMemberName) ?? yearMembers[0];
  const activeMemberIndex = yearMembers.findIndex(
    (member) => member.name === activeMember.name,
  );
  const directorMembers = yearMembers.filter(
    (member) => getDepartment(member.role) === "DIRECTORS",
  );

  const selectYear = (year: string) => {
    const nextMembers = teamMembers.filter((member) => member.year === year);
    setActiveYear(year);
    setActiveMemberName(nextMembers[0].name);
  };

  const moveMember = (direction: number) => {
    const nextIndex = (activeMemberIndex + direction + yearMembers.length) % yearMembers.length;
    setActiveMemberName(yearMembers[nextIndex].name);
  };

  return (
    <section id="team" className={styles.team} aria-labelledby="team-title">
      <div className={styles.sectionFrame}>
        <header className={styles.teamHeader}>
          <h2 id="team-title">
            성장을 설계하고,
            <br />
            <span>완주를 돕는 사람들.</span>
          </h2>
          <div className={styles.yearTabs} role="tablist" aria-label="운영진 연도 선택">
            {years.map((year) => (
              <button
                key={year}
                type="button"
                role="tab"
                aria-selected={activeYear === year}
                aria-controls="team-members-panel"
                onClick={() => selectYear(year)}
              >
                {year}
              </button>
            ))}
          </div>
        </header>

        <div id="team-members-panel" role="tabpanel" className={styles.teamOrgSystem}>
          <div className={styles.orgChart} aria-label={`${activeYear}년 운영진 조직도`}>
            <div className={styles.orgChartTopline}>
              <span>{activeYear} ORGANIZATION MAP</span>
              <span>{String(yearMembers.length).padStart(2, "0")} PEOPLE · 05 UNITS</span>
            </div>

            <section className={styles.orgDirectors} aria-labelledby="directors-title">
              <header>
                <span>00</span>
                <div>
                  <h3 id="directors-title">대표단</h3>
                  <p>Direction &amp; Operations</p>
                </div>
              </header>
              <div className={styles.orgDirectorNodes}>
                {directorMembers.map((member) => (
                  <button
                    key={member.name}
                    type="button"
                    aria-pressed={activeMember.name === member.name}
                    onClick={() => setActiveMemberName(member.name)}
                    className={styles.orgPersonNode}
                  >
                    <span aria-hidden="true">{member.avatar}</span>
                    <span>
                      <strong>{member.name}</strong>
                      <small>{getKoreanRole(member.role)}</small>
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <div className={styles.orgTrunk} aria-hidden="true">
              <span />
            </div>

            <div className={styles.orgDepartments}>
              {departmentGroups.map((group, groupIndex) => {
                const members = yearMembers.filter(
                  (member) => getDepartment(member.role) === group.key,
                );
                return (
                  <section
                    key={group.key}
                    className={styles.orgDepartment}
                    data-empty={members.length === 0 ? "true" : undefined}
                    aria-labelledby={`department-${group.key}`}
                  >
                    <header>
                      <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                      <span>{String(members.length).padStart(2, "0")}</span>
                    </header>
                    <div className={styles.orgDepartmentTitle}>
                      <h3 id={`department-${group.key}`}>{group.name}</h3>
                      <p>{group.english}</p>
                    </div>
                    <p className={styles.orgDepartmentDescription}>{group.description}</p>
                    <div className={styles.orgDepartmentNodes}>
                      {members.length > 0 ? members.map((member) => (
                        <button
                          key={member.name}
                          type="button"
                          aria-pressed={activeMember.name === member.name}
                          onClick={() => setActiveMemberName(member.name)}
                          className={styles.orgPersonNode}
                        >
                          <span aria-hidden="true">{member.avatar}</span>
                          <span>
                            <strong>{member.name}</strong>
                            <small>{getKoreanRole(member.role)}</small>
                          </span>
                        </button>
                      )) : (
                        <p className={styles.orgEmpty}>기록 준비 중</p>
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>

          <article key={activeMember.name} className={styles.orgProfile} aria-live="polite">
            <div className={styles.orgProfileTopline}>
              <span>{getDepartment(activeMember.role)}</span>
              <span>{activeYear} · {String(activeMemberIndex + 1).padStart(2, "0")}</span>
            </div>
            <div className={styles.orgProfileAvatar} aria-hidden="true">{activeMember.avatar}</div>
            <div className={styles.orgProfileCopy}>
              <p>{activeMember.cohort} · {getKoreanRole(activeMember.role)}</p>
              <h3>{activeMember.name}</h3>
              <strong>{activeMember.role}</strong>
              <blockquote>“{activeMember.message}”</blockquote>
            </div>
            <div className={styles.orgProfileControls} aria-label="운영진 이동">
              <button type="button" onClick={() => moveMember(-1)} aria-label="이전 운영진">
                <ArrowLeft aria-hidden="true" /> PREV
              </button>
              <span>{String(activeMemberIndex + 1).padStart(2, "0")} / {String(yearMembers.length).padStart(2, "0")}</span>
              <button type="button" onClick={() => moveMember(1)} aria-label="다음 운영진">
                NEXT <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
