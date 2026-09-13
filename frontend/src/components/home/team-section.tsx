"use client";

import { useState } from "react";

import type { Member, MemberPosition } from "@/lib/notion";
import styles from "@/components/home/home.module.css";

type TeamMember = Pick<
  Member,
  "id" | "name" | "introduction" | "part" | "year" | "cohort" | "position"
>;

type Props = {
  members: TeamMember[];
};

const organizationGroups = [
  { key: "DIRECTORS", name: "회장단", english: "Leaders" },
  {
    key: "PLANNING_DESIGN",
    name: "기획 · 디자인",
    english: "Planning & Design",
  },
  { key: "FRONTEND", name: "프론트엔드", english: "Frontend" },
  { key: "BACKEND", name: "백엔드", english: "Backend" },
] as const;

type DepartmentKey = (typeof organizationGroups)[number]["key"];

const positionOrder: Record<MemberPosition, number> = {
  회장: 0,
  부회장: 1,
  운영진: 2,
  부원: 3,
};

function getDepartment(member: TeamMember): DepartmentKey {
  if (member.position === "회장" || member.position === "부회장") {
    return "DIRECTORS";
  }
  if (member.part.includes("프론트")) return "FRONTEND";
  if (member.part.includes("백엔드")) return "BACKEND";
  return "PLANNING_DESIGN";
}

export function TeamSection({ members }: Props) {
  const years = [...new Set(members.map((member) => member.year))]
    .filter(Boolean)
    .sort((a, b) => b - a);
  const latestYear = years[0] ?? new Date().getFullYear();
  const displayedYears = Array.from(
    { length: 3 },
    (_, index) => latestYear - index,
  );
  const [activeYear, setActiveYear] = useState(years[0] ?? 0);
  const [expandedGroupKey, setExpandedGroupKey] =
    useState<DepartmentKey | null>("DIRECTORS");
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null);

  const yearMembers = members
    .filter((member) => member.year === activeYear)
    .sort(
      (a, b) =>
        positionOrder[a.position] - positionOrder[b.position] ||
        a.name.localeCompare(b.name, "ko"),
    );

  const selectYear = (year: number) => {
    setActiveYear(year);
    setExpandedGroupKey("DIRECTORS");
    setExpandedMemberId(null);
  };

  const selectGroup = (group: DepartmentKey) => {
    setExpandedGroupKey((currentGroup) =>
      currentGroup === group ? null : group,
    );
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
            멋사의 한 해를
            <br />
            <span>같이 이끌어가는 사람들</span>
          </h2>
          <div className={styles.teamHeaderAside}>
            <p>
              <strong>세션을 이끌고 활동을 준비하는 사람들입니다.</strong> 각자의 경험과
              노하우를 나누며 아기사자들의 배움과 협업을 돕습니다.
            </p>
          </div>
          <div className={styles.yearTabs} role="tablist" aria-label="운영진 연도 선택">
            {displayedYears.map((year) => (
              <button
                key={year}
                type="button"
                role="tab"
                aria-selected={activeYear === year}
                aria-controls="team-members-panel"
                disabled={!years.includes(year)}
                onClick={() => selectYear(year)}
              >
                {year}
              </button>
            ))}
          </div>
        </header>

        <div id="team-members-panel" role="tabpanel" className={styles.teamOrgSystem}>
          <div className={styles.orgGroupTabs} role="group" aria-label="운영진 조직 구성">
            <span className={styles.orgTreeConnector} aria-hidden="true" />
            {organizationGroups.map((group) => {
              const groupMembers = yearMembers.filter(
                (member) => getDepartment(member) === group.key,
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
                        const isMemberExpanded =
                          isGroupExpanded || expandedMemberId === member.id;

                        return (
                          <div
                            key={member.id}
                            className={styles.orgEmbeddedMemberCard}
                            data-expanded={isMemberExpanded}
                          >
                            <button
                              type="button"
                              className={styles.orgEmbeddedMemberTrigger}
                              aria-expanded={isMemberExpanded}
                              aria-controls={`org-member-${member.id}`}
                              onClick={() => selectMember(member.id, group.key)}
                            >
                              <span className={styles.orgEmbeddedMemberHeading}>
                                <strong>{member.name}</strong>
                                <span
                                  className={styles.orgEmbeddedMemberInlineMeta}
                                  aria-hidden={!isMemberExpanded}
                                >
                                  <span>{member.position}</span>
                                  <small>{member.cohort}기</small>
                                </span>
                              </span>
                            </button>
                            <div
                              id={`org-member-${member.id}`}
                              className={styles.orgEmbeddedMemberDetail}
                              role="region"
                              aria-label={`${member.name} 상세 정보`}
                              aria-hidden={!isMemberExpanded}
                            >
                              <p>{member.introduction}</p>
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
