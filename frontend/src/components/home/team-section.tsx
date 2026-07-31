"use client";

import { useState } from "react";
import styles from "@/components/home/home.module.css";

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
const organizationGroups = [
  {
    key: "DIRECTORS",
    name: "대표단",
    english: "Leaders",
  },
  {
    key: "PLANNING_DESIGN",
    name: "기획 · 디자인",
    english: "Planning & Design",
  },
  {
    key: "FRONTEND",
    name: "프론트엔드",
    english: "Frontend",
  },
  {
    key: "BACKEND",
    name: "백엔드",
    english: "Backend",
  },
] as const;

type DepartmentKey = (typeof organizationGroups)[number]["key"];

function getDepartment(role: string): DepartmentKey {
  if (role.includes("Director")) return "DIRECTORS";
  if (role.includes("Frontend")) return "FRONTEND";
  if (role.includes("Backend")) return "BACKEND";
  return "PLANNING_DESIGN";
}

export function TeamSection() {
  const [activeYear, setActiveYear] = useState("2026");
  const [expandedGroupKey, setExpandedGroupKey] =
    useState<DepartmentKey | null>("DIRECTORS");
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null);

  const yearMembers = teamMembers.filter((member) => member.year === activeYear);

  const selectYear = (year: string) => {
    setActiveYear(year);
    setExpandedGroupKey("DIRECTORS");
    setExpandedMemberId(null);
  };

  const selectGroup = (group: DepartmentKey) => {
    setExpandedGroupKey((currentGroup) => (currentGroup === group ? null : group));
    setExpandedMemberId(null);
  };

  const selectMember = (memberId: string, group: DepartmentKey) => {
    if (expandedGroupKey === group) {
      setExpandedGroupKey(null);
      setExpandedMemberId(memberId);
      return;
    }

    setExpandedMemberId((currentMemberId) =>
      currentMemberId === memberId ? null : memberId,
    );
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
          <div
            className={styles.orgGroupTabs}
            role="group"
            aria-label="운영진 조직 구조"
          >
            <span className={styles.orgTreeConnector} aria-hidden="true" />
            {organizationGroups.map((group) => {
              const groupMembers = yearMembers.filter(
                (member) => getDepartment(member.role) === group.key,
              );
              const isGroupExpanded = expandedGroupKey === group.key;
              return (
                <div
                  key={group.key}
                  className={styles.orgGroupNode}
                  data-level={group.key === "DIRECTORS" ? "root" : "unit"}
                  data-group={group.key}
                  data-expanded={isGroupExpanded}
                >
                  <button
                    type="button"
                    className={styles.orgGroupHeader}
                    aria-expanded={isGroupExpanded}
                    aria-controls={`org-group-${activeYear}-${group.key}`}
                    onClick={() => selectGroup(group.key)}
                  >
                    <span className={styles.orgGroupTitle}>
                      <strong>{group.name}</strong>
                      <span>{group.english}</span>
                    </span>
                    <span className={styles.orgToggleIndicator} aria-hidden="true" />
                  </button>
                  <div
                    id={`org-group-${activeYear}-${group.key}`}
                    className={styles.orgMemberDrawer}
                    role="region"
                    aria-label={`${group.name} 멤버`}
                  >
                    <div className={styles.orgMemberDrawerInner}>
                      {groupMembers.map((member) => {
                        const memberId = `${activeYear}-${group.key}-${member.avatar}`;
                        const isMemberExpanded =
                          isGroupExpanded || expandedMemberId === memberId;

                        return (
                          <div
                            key={member.name}
                            className={styles.orgEmbeddedMemberCard}
                            data-expanded={isMemberExpanded}
                          >
                            <button
                              type="button"
                              className={styles.orgEmbeddedMemberTrigger}
                              aria-expanded={isMemberExpanded}
                              aria-controls={`org-member-${memberId}`}
                              onClick={() => selectMember(memberId, group.key)}
                            >
                              <span className={styles.orgEmbeddedMemberHeading}>
                                <strong>{member.name}</strong>
                                <span
                                  className={styles.orgEmbeddedMemberInlineMeta}
                                  aria-hidden={!isMemberExpanded}
                                >
                                  <span>{member.role.split(" / ")[1]}</span>
                                  <small>{member.cohort}</small>
                                </span>
                              </span>
                            </button>
                            <div
                              id={`org-member-${memberId}`}
                              className={styles.orgEmbeddedMemberDetail}
                              role="region"
                              aria-label={`${member.name} 상세 정보`}
                              aria-hidden={!isMemberExpanded}
                            >
                              <blockquote>“{member.message}”</blockquote>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
