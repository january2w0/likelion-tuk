"use client";

import Image from "next/image";
import { useState } from "react";
import type { CSSProperties } from "react";
import styles from "./home.module.css";

const calendarMonths = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

const activities = [
  {
    number: "01",
    title: "주간 세션",
    englishTitle: "Weekly Session",
    label: "매주 배우고 실습하기",
    description:
      "개발 기초부터 트랙별 실습까지, 정기 세션에서 직접 코드를 작성하며 배운 내용을 자기 것으로 만듭니다.",
    image: "/images/weekly_session.png",
  },
  {
    number: "02",
    title: "멘토링",
    englishTitle: "Mentoring",
    label: "막힌 지점을 함께 풀기",
    description:
      "현업 선배와 전문가의 피드백을 통해 기술적인 한계를 넘고, 진로와 다음 성장 방향을 구체적으로 점검합니다.",
    image: "/images/mentoring.png",
  },
  {
    number: "03",
    title: "프로젝트",
    englishTitle: "Team Project",
    label: "아이디어를 서비스로 만들기",
    description:
      "기획자, 디자이너, 개발자가 역할을 나누고 사용자에게 실제로 작동하는 디지털 서비스를 끝까지 구현합니다.",
    image: "/images/project.png",
  },
  {
    number: "04",
    title: "컨퍼런스",
    englishTitle: "Conference",
    label: "학교 밖 동료와 연결되기",
    description:
      "전국 대학 네트워킹과 기술 컨퍼런스, 연합 행사에서 프로젝트를 공유하고 새로운 협업의 접점을 만듭니다.",
    image: "/images/conference.png",
  },
];

const calendarEvents = [
  { title: "참여 대학 모집", start: 1, end: 2, type: "moment", track: 1 },
  { title: "운영진 가입 마감", start: 2, end: 3, type: "moment", track: 1 },
  { title: "대표 LT", start: 2, end: 3, type: "moment", track: 2 },
  { title: "아기사자 가입 마감", start: 3, end: 4, type: "moment", track: 2 },
  { title: "전체 OT", start: 3, end: 4, type: "moment", track: 3 },
  { title: "교육 자료 지급", start: 3, end: 4, type: "moment", track: 4 },
  { title: "1학기 스터디", start: 3, end: 7, type: "period", track: 1 },
  { title: "중앙 아이디어톤", start: 5, end: 6, type: "moment", track: 2 },
  { title: "중앙 해커톤", start: 7, end: 9, type: "moment", track: 1 },
  { title: "2학기 스터디", start: 9, end: 13, type: "period", track: 1 },
  {
    title: "권역별 연합 해커톤 & 기업 연계 해커톤",
    start: 9,
    end: 13,
    type: "moment",
    track: 2,
  },
];
export function RoadmapSection() {
  const [activeActivityIndex, setActiveActivityIndex] = useState(0);

  return (
    <section
      id="schedule"
      className={styles.roadmap}
      aria-labelledby="roadmap-title"
    >
      <div className={styles.sectionFrame}>
        <header className={styles.darkHeader}>
          <h2 id="roadmap-title">
            배우고, 묻고,
            <br />
            <span>만들고, 연결하는 1년.</span>
          </h2>
          <div className={styles.roadmapHeaderAside}>
            <p>
              네 가지 활동은 한 해 동안 반복되고 겹칩니다. 모집부터 해커톤까지 이어지는
              실제 일정 안에서 배움이 결과로 바뀝니다.
            </p>
          </div>
        </header>

        <div className={styles.programmeBoard}>
          <div
            className={styles.activityAccordion}
            role="group"
            aria-label="주요 활동 네 가지"
          >
            {activities.map((activity, index) => {
              const isActive = activeActivityIndex === index;

              return (
                <button
                  key={activity.title}
                  type="button"
                  className={styles.activityPanel}
                  aria-pressed={isActive}
                  onClick={() => setActiveActivityIndex(index)}
                  onFocus={() => setActiveActivityIndex(index)}
                  onMouseEnter={() => setActiveActivityIndex(index)}
                  style={{ "--activity-index": index } as CSSProperties}
                >
                  <Image
                    src={activity.image}
                    alt=""
                    fill
                    sizes="(max-width: 959px) 100vw, 72vw"
                    className={styles.coverImage}
                  />
                  <span className={styles.activityPanelShade} aria-hidden="true" />
                  <span className={styles.activityPanelMeta}>
                    <span>{activity.englishTitle}</span>
                  </span>
                  <span className={styles.activityPanelCopy}>
                    <strong>{activity.title}</strong>
                    <span>{activity.description}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <section className={styles.yearFlowFrame} aria-labelledby="annual-calendar-title">
          <h3 id="annual-calendar-title" className={styles.srOnly}>
            2026년 연간 일정
          </h3>

          <div className={styles.annualTimelineViewport}>
            <div className={styles.annualTimelineCanvas}>
              <ol className={styles.annualTimelineMonths} aria-label="2026년 월별 일정">
                {calendarMonths.map((month, index) => (
                  <li key={month}>
                    <strong>{index + 1}월</strong>
                  </li>
                ))}
              </ol>

              <div className={styles.annualTimelineAxis} aria-hidden="true">
                {calendarMonths.map((month) => <span key={month} />)}
              </div>

              <ol className={styles.annualTimelineEvents} aria-label="2026년 연간 주요 일정">
                {calendarEvents.map((event) => (
                  <li
                    key={event.title}
                    data-event-type={event.type}
                    style={
                      {
                        "--timeline-start": event.start,
                        "--timeline-span": event.end - event.start,
                        "--timeline-track": event.track,
                      } as CSSProperties
                    }
                  >
                    <strong>{event.title}</strong>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        <p className={styles.annualTimelineNote}>
          * 연간 일정은 변경될 수 있으며, 해당 시점에 상세 공지 및 가이드가 배포될 예정입니다.
        </p>
      </div>
    </section>
  );
}
