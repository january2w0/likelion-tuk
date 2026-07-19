import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./home.module.css";

const months = [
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
    verb: "MEET",
    period: "JAN—MAR",
    title: "주간 세션",
    englishTitle: "Weekly Session",
    statement: "함께 시작하는 법을 맞춥니다.",
    description:
      "새로운 동료를 만나 한 해의 목표와 협업 방식을 맞추고, 매주 배우는 리듬을 함께 만듭니다.",
    image: "/images/weekly_session.png",
    start: 1,
    end: 4,
    phaseSummary: "모집 · OT · 주간 학습",
    tone: "session",
  },
  {
    number: "02",
    verb: "LEARN",
    period: "MAR—JUN",
    title: "멘토링",
    englishTitle: "Mentoring Session",
    statement: "배운 기술을 문제와 연결합니다.",
    description:
      "트랙별 기초를 단단히 쌓고, 피드백을 주고받으며 해결하고 싶은 문제를 구체적인 아이디어로 발전시킵니다.",
    image: "/images/mentoring.png",
    start: 3,
    end: 7,
    phaseSummary: "트랙 스터디 · 아이디어톤",
    tone: "mentoring",
  },
  {
    number: "03",
    verb: "BUILD",
    period: "JUL—AUG",
    title: "프로젝트",
    englishTitle: "Project Collaboration",
    statement: "아이디어를 작동하는 결과로 만듭니다.",
    description:
      "기획자, 디자이너, 개발자가 역할의 경계를 이해하며 짧고 밀도 높은 제작 과정에 몰입합니다.",
    image: "/images/project.png",
    start: 7,
    end: 9,
    phaseSummary: "집중 제작 · 중앙 해커톤",
    tone: "project",
  },
  {
    number: "04",
    verb: "EXPAND",
    period: "SEP—DEC",
    title: "컨퍼런스",
    englishTitle: "Networking & Conference",
    statement: "완성한 경험을 더 넓게 확장합니다.",
    description:
      "첫 결과를 돌아보고 기술을 심화하며, 다른 학교와 기업의 동료들을 만나 다음 협업의 가능성을 넓힙니다.",
    image: "/images/conference.png",
    start: 9,
    end: 13,
    phaseSummary: "심화 학습 · 연합 교류",
    tone: "conference",
  },
];

const milestones = [
  { number: "01", month: "JAN", title: "참여 대학 모집" },
  { number: "02", month: "FEB", title: "운영진 가입 마감 · 대표 LT" },
  { number: "03", month: "MAR", title: "아기사자 가입 마감 · 전체 OT" },
  { number: "04", month: "MAY", title: "중앙 아이디어톤" },
  { number: "05", month: "JUL—AUG", title: "중앙 해커톤" },
  { number: "06", month: "SEP—DEC", title: "2학기 스터디 · 연합 및 기업 연계 해커톤" },
];

export function RoadmapSection() {
  return (
    <section id="schedule" className={styles.roadmap} aria-labelledby="roadmap-title">
      <div className={styles.sectionFrame}>
        <header className={styles.darkHeader}>
          <h2 id="roadmap-title">
            네 가지 활동이,
            <br />
            <span>한 해의 흐름</span>이 됩니다.
          </h2>
          <p className={styles.darkHeaderAside}>
            먼저 우리가 반복해서 경험하는 활동을 살펴보고, 그 활동들이 1월부터
            12월까지 어떻게 겹치고 이어지는지 확인하세요.
          </p>
        </header>

        <section className={styles.activityAtlas} aria-labelledby="activity-atlas-title">
          <header className={styles.roadmapSubHeader}>
            <h3 id="activity-atlas-title">배우고, 묻고, 만들고, 연결합니다.</h3>
            <p>
              주간 세션은 리듬을 만들고, 멘토링은 방향을 다듬습니다. 프로젝트에서
              결과를 만들고, 컨퍼런스에서 경험을 더 넓게 연결합니다.
            </p>
          </header>

          <div className={styles.activityBoard}>
            {activities.map((activity) => (
              <article key={activity.title} className={styles.activityCard}>
                <figure className={styles.activityCardMedia}>
                  <Image
                    src={activity.image}
                    alt={`${activity.title} 활동 장면`}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1200px) 46vw, 44rem"
                    className={styles.coverImage}
                  />
                  <figcaption>
                    <span>{activity.number}</span>
                    <strong>{activity.verb}</strong>
                  </figcaption>
                </figure>

                <div className={styles.activityCardCopy}>
                  <div className={styles.activityCardMeta}>
                    <span>{activity.period}</span>
                    <span>{activity.englishTitle}</span>
                  </div>
                  <h4>{activity.title}</h4>
                  <p className={styles.activityStatement}>{activity.statement}</p>
                  <p className={styles.activityDescription}>{activity.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.annualFlow} aria-labelledby="annual-flow-title">
          <header className={styles.roadmapSubHeader}>
            <h3 id="annual-flow-title">1월부터 12월까지, 경험은 끊기지 않습니다.</h3>
            <p>
              네 활동은 순서대로 끝나기보다 서로 겹치며 다음 단계의 기반이 됩니다.
              월별 축을 따라 한 해의 밀도와 전환점을 함께 읽을 수 있습니다.
            </p>
          </header>

          <div className={styles.annualTimelineFrame}>
            <div className={styles.annualTimelineTopline}>
              <span>LIKELION TUK · ANNUAL FLOW</span>
              <span>TRACKPAD / SWIPE · JAN → DEC</span>
            </div>

            <div
              className={styles.annualTimelineScroller}
              role="region"
              aria-label="1월부터 12월까지의 연간 활동 일정"
              tabIndex={0}
            >
              <div className={styles.annualTimelineCanvas}>
                <div className={styles.timelineMonths} aria-hidden="true">
                  {months.map((month, index) => (
                    <span key={month} data-quarter={index % 3 === 0 ? "true" : undefined}>
                      <small>{String(index + 1).padStart(2, "0")}</small>
                      <strong>{month}</strong>
                    </span>
                  ))}
                </div>

                <div className={styles.timelineAxis} aria-hidden="true">
                  {months.map((month, index) => (
                    <span key={month} data-quarter={index % 3 === 0 ? "true" : undefined} />
                  ))}
                </div>

                <ol className={styles.timelinePhases} aria-label="활동별 진행 기간">
                  {activities.map((activity, index) => (
                    <li
                      key={activity.title}
                      data-tone={activity.tone}
                      style={
                        {
                          "--timeline-start": activity.start,
                          "--timeline-end": activity.end,
                          "--timeline-row": index + 1,
                        } as CSSProperties
                      }
                    >
                      <div>
                        <span>{activity.number}</span>
                        <strong>{activity.title}</strong>
                      </div>
                      <p>{activity.phaseSummary}</p>
                      <small>{activity.period}</small>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className={styles.milestoneTopline}>
              <span>KEY MOMENTS</span>
              <span>06 / 2026</span>
            </div>
            <ol className={styles.milestoneLedger} aria-label="연간 주요 일정">
              {milestones.map((milestone) => (
                <li key={`${milestone.month}-${milestone.title}`}>
                  <span>{milestone.number}</span>
                  <div>
                    <small>{milestone.month}</small>
                    <strong>{milestone.title}</strong>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </section>
  );
}
