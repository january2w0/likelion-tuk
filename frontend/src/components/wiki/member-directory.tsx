"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Crown, Search, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import styles from "./member-directory.module.css";

type DirectoryMember = {
  id: string;
  slug: string;
  name: string;
  github: string;
  department: string;
  part: string;
  cohort: number;
  isExecutive: boolean;
  isActive: boolean;
};

type Props = {
  members: DirectoryMember[];
  isUnavailable?: boolean;
};

const PART_ORDER = ["기획·디자인", "프론트엔드", "백엔드", "파이썬팀"];

const koreanCollator = new Intl.Collator("ko");

export function MemberDirectory({ members, isUnavailable = false }: Props) {
  const [query, setQuery] = useState("");
  const [selectedCohort, setSelectedCohort] = useState<number | "all">("all");
  const [selectedPart, setSelectedPart] = useState("all");
  const deferredQuery = useDeferredValue(query.trim().toLocaleLowerCase("ko"));

  const cohorts = useMemo(
    () => [...new Set(members.map((member) => member.cohort))].sort((a, b) => b - a),
    [members],
  );

  const parts = useMemo(() => {
    const available = new Set(members.map((member) => member.part));
    return [
      ...PART_ORDER.filter((part) => available.has(part)),
      ...[...available].filter((part) => !PART_ORDER.includes(part)).sort(koreanCollator.compare),
    ];
  }, [members]);

  const cohortCounts = useMemo(
    () =>
      members.reduce<Record<number, number>>((counts, member) => {
        counts[member.cohort] = (counts[member.cohort] ?? 0) + 1;
        return counts;
      }, {}),
    [members],
  );

  const partCounts = useMemo(
    () =>
      members.reduce<Record<string, number>>((counts, member) => {
        counts[member.part] = (counts[member.part] ?? 0) + 1;
        return counts;
      }, {}),
    [members],
  );

  const cohortItems = useMemo<Array<{ label: string; value: string }>>(
    () => [
      { label: "전체 기수", value: "all" },
      ...cohorts.map((cohort) => ({
        label: `${cohort}기 · ${cohortCounts[cohort]}명`,
        value: String(cohort),
      })),
    ],
    [cohortCounts, cohorts],
  );

  const partItems = useMemo(
    () => [
      { label: "전체 파트", value: "all" },
      ...parts.map((part) => ({
        label: `${part} · ${partCounts[part]}명`,
        value: part,
      })),
    ],
    [partCounts, parts],
  );

  const filteredMembers = useMemo(() => {
    return members
      .filter((member) => selectedCohort === "all" || member.cohort === selectedCohort)
      .filter((member) => selectedPart === "all" || member.part === selectedPart)
      .filter((member) => {
        if (!deferredQuery) return true;
        return [member.name, member.department, member.part]
          .join(" ")
          .toLocaleLowerCase("ko")
          .includes(deferredQuery);
      })
      .toSorted(
        (a, b) => b.cohort - a.cohort || koreanCollator.compare(a.name, b.name),
      );
  }, [deferredQuery, members, selectedCohort, selectedPart]);

  const hasActiveFilter =
    query.length > 0 || selectedCohort !== "all" || selectedPart !== "all";

  function resetFilters() {
    setQuery("");
    setSelectedCohort("all");
    setSelectedPart("all");
  }

  return (
    <main className={styles.directoryLayout}>
      <aside className={styles.directorySidebar} aria-label="구성원 탐색">
        <div className={styles.sidebarInner}>
          <div className={styles.sidebarHeading}>
            <h1>
              부원들의 이야기를 <span>위키</span>에서 만나보세요
            </h1>
          </div>


          {!isUnavailable ? (
            <div className={styles.toolbar}>
          <label className={styles.searchField}>
            <span className={styles.visuallyHidden}>구성원 검색</span>
            <Search aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="이름, 학과, 파트 검색"
              autoComplete="off"
            />
            {query ? (
              <button type="button" onClick={() => setQuery("")} aria-label="검색어 지우기">
                <X aria-hidden="true" />
              </button>
            ) : null}
          </label>

          <div className={styles.filterControls}>
            <div className={styles.filterSelect}>
              <Select
                items={cohortItems}
                modal={false}
                value={String(selectedCohort)}
                onValueChange={(value) => {
                  if (value !== null) {
                    setSelectedCohort(value === "all" ? "all" : Number(value));
                  }
                }}
              >
                <SelectTrigger aria-label="기수 선택">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent data-surface="sheet" align="start">
                  <SelectGroup>
                    {cohortItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className={styles.filterSelect}>
              <Select
                items={partItems}
                modal={false}
                value={selectedPart}
                onValueChange={(value) => {
                  if (value !== null) setSelectedPart(value);
                }}
              >
                <SelectTrigger aria-label="파트 선택">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent data-surface="sheet" align="start">
                  <SelectGroup>
                    {partItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {hasActiveFilter ? (
              <button type="button" className={styles.resetButton} onClick={resetFilters}>
                초기화
              </button>
            ) : null}
          </div>
            </div>
          ) : null}

          <p className={styles.resultCount} aria-live="polite">
            {isUnavailable ? (
              <>
                연결 상태 <strong>—</strong>
              </>
            ) : (
              <>
                {hasActiveFilter ? "검색 결과" : "전체 구성원"}
                <strong>{filteredMembers.length}</strong>
              </>
            )}
          </p>
        </div>
      </aside>

      <section className={styles.profileGallery} aria-labelledby="directory-title">
        <h2 id="directory-title" className={styles.visuallyHidden}>구성원 프로필</h2>
        {isUnavailable ? (
          <div className={styles.noResults} role="status">
            <span>DATA CONNECTION</span>
            <h3>구성원 정보를 불러오지 못했습니다.</h3>
            <p>데이터 연결을 확인하고 잠시 후 다시 시도해주세요.</p>
            <button type="button" onClick={() => window.location.reload()}>
              다시 시도
            </button>
          </div>
        ) : filteredMembers.length > 0 ? (
          <div className={styles.memberGrid}>
            {filteredMembers.map((member, index) => (
              <Link
                key={member.id}
                href={`/wiki/${member.slug}`}
                className={styles.memberCard}
                data-part={member.part}
                data-variant={index % 4}
              >
                <div className={styles.profilePortrait} aria-hidden="true">
                  <span className={styles.profileGlyph}>{member.name.slice(0, 1)}</span>
                  {member.github ? (
                    <Image
                      src={`${member.github.replace(/\/$/, "")}.png?size=460`}
                      alt=""
                      fill
                      sizes="(max-width: 48rem) 50vw, (max-width: 70rem) 25vw, 20vw"
                      className={styles.profileImage}
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}
                </div>

                <div className={styles.profileCaption}>
                  <div>
                    <h3>
                      {member.name}
                      {member.isExecutive ? (
                        <span className={styles.executiveCrown} aria-label="운영진">
                          <Crown aria-hidden="true" />
                        </span>
                      ) : null}
                    </h3>
                    <p>{member.part} · {member.cohort}기</p>
                  </div>
                  <ArrowUpRight className={styles.cardArrow} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className={styles.noResults}>
            <span>NO MATCHES</span>
            <h3>조건에 맞는 구성원이 없습니다.</h3>
            <p>검색어를 바꾸거나 필터를 초기화해보세요.</p>
            <button type="button" onClick={resetFilters}>필터 초기화</button>
          </div>
        )}
      </section>
    </main>
  );
}
