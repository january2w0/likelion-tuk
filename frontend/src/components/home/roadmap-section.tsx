"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
  {
    number: "01",
    title: "참여 대학 모집",
    period: "JAN",
    kind: "모집",
    start: 1,
    end: 2,
    type: "moment",
    track: 3,
  },
  {
    number: "02",
    title: "운영진 가입 마감",
    period: "FEB",
    kind: "모집",
    start: 2,
    end: 3,
    type: "moment",
    track: 3,
  },
  {
    number: "03",
    title: "아기사자 가입 마감",
    period: "MAR",
    kind: "모집",
    start: 3,
    end: 4,
    type: "moment",
    track: 3,
  },
  {
    number: "04",
    title: "대표 LT",
    period: "FEB",
    kind: "온보딩",
    start: 2,
    end: 3,
    type: "moment",
    track: 4,
  },
  {
    number: "05",
    title: "전체 OT · 교육 자료 지급",
    period: "MAR",
    kind: "온보딩",
    start: 3,
    end: 4,
    type: "moment",
    track: 4,
  },
  {
    number: "06",
    title: "1학기 스터디",
    period: "MAR—JUN",
    kind: "학습",
    start: 3,
    end: 7,
    type: "period",
    track: 1,
  },
  {
    number: "07",
    title: "2학기 스터디",
    period: "SEP—DEC",
    kind: "학습",
    start: 9,
    end: 13,
    type: "period",
    track: 1,
  },
  {
    number: "08",
    title: "중앙 아이디어톤",
    period: "MAY",
    kind: "프로젝트",
    start: 5,
    end: 6,
    type: "moment",
    track: 4,
  },
  {
    number: "09",
    title: "중앙 해커톤",
    period: "JUL—AUG",
    kind: "프로젝트",
    start: 7,
    end: 9,
    type: "period",
    track: 1,
  },
  {
    number: "10",
    title: "연합 · 기업 연계 해커톤",
    period: "SEP—DEC",
    kind: "프로젝트",
    start: 9,
    end: 13,
    type: "period",
    track: 2,
  },
];

const calendarYear = [
  ["jan", "모집 시작", "함께할 대학과 새로운 한 해의 출발점을 만듭니다.", ["01"], null, "recruit"],
  ["feb", "운영진 온보딩", "운영진 합류를 마무리하고 대표단이 먼저 방향을 맞춥니다.", ["02", "04"], null, "recruit"],
  ["mar", "함께 출발", "모집을 마감하고 OT와 1학기 학습을 시작합니다.", ["03", "05", "06"], "/images/weekly_session.png", "learn"],
  ["apr", "학습의 리듬", "정기적인 1학기 스터디가 이어집니다.", ["06"], null, "learn"],
  ["may", "아이디어 검증", "학습을 이어가며 중앙 아이디어톤에서 문제와 해법을 구체화합니다.", ["06", "08"], "/images/project.png", "build"],
  ["jun", "학기 마무리", "1학기 스터디를 정리하고 집중 제작을 준비합니다.", ["06"], null, "learn"],
  ["jul", "집중 제작", "중앙 해커톤을 향해 팀의 아이디어를 빠르게 구현합니다.", ["09"], "/images/project.png", "build"],
  ["aug", "해커톤 완주", "몰입한 결과를 중앙 해커톤에서 하나의 서비스로 완성합니다.", ["09"], null, "build"],
  ["sep", "두 번째 성장", "2학기 학습과 연합 프로젝트가 함께 시작됩니다.", ["07", "10"], "/images/conference.png", "connect"],
  ["oct", "심화와 연결", "스터디를 지속하며 학교 밖 동료와 협업을 확장합니다.", ["07", "10"], null, "connect"],
  ["nov", "연합 제작", "연합·기업 연계 해커톤을 통해 더 큰 문제에 도전합니다.", ["07", "10"], "/images/conference.png", "connect"],
  ["dec", "회고와 다음", "학습과 연합 프로젝트를 정리하고 다음 해로 이어갑니다.", ["07", "10"], null, "connect"],
].map(([key, title, summary, eventNumbers, image, tone], index) => ({
  key: key as string,
  sceneKey: index < 6 ? (key as string) : index < 8 ? "jul-aug" : "sep-dec",
  layout: ["split", "reverse", "feature", "split", "poster", "reverse"][index] ?? "split",
  number: String(index + 1).padStart(2, "0"),
  month: calendarMonths[index],
  koreanMonth: `${index + 1}월`,
  title: title as string,
  summary: summary as string,
  eventNumbers: eventNumbers as string[],
  image: image as string | null,
  tone: tone as string,
}));

const sharedCalendarScenes = {
  "jul-aug": {
    layout: "poster",
    number: "07—08",
    month: "JUL—AUG",
    koreanMonth: "7–8월",
    title: "중앙 해커톤",
    summary: "7월부터 8월까지, 팀의 아이디어를 빠르게 구현하고 하나의 서비스로 완성합니다.",
    eventNumbers: ["09"],
    image: "/images/project.png",
    tone: "build",
  },
  "sep-dec": {
    layout: "reverse",
    number: "09—12",
    month: "SEP—DEC",
    koreanMonth: "9–12월",
    title: "2학기 학습과 연합",
    summary: "2학기 스터디를 이어가며 권역별 연합·기업 연계 해커톤으로 협업의 범위를 넓힙니다.",
    eventNumbers: ["07", "10"],
    image: "/images/conference.png",
    tone: "connect",
  },
};

export function RoadmapSection() {
  const [activeActivityIndex, setActiveActivityIndex] = useState(0);
  const [activeMonthIndex, setActiveMonthIndex] = useState(0);
  const monthRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const stages = monthRefs.current.filter((stage): stage is HTMLElement => Boolean(stage));
    if (!stages.length) return;
    const journey = stages[0].closest<HTMLElement>(`.${styles.yearJourney}`);
    if (!journey) return;

    let animationFrame = 0;
    const updateActiveMonth = () => {
      animationFrame = 0;
      const isInternalScroll = journey.scrollHeight > journey.clientHeight;
      const monthStep = (journey.scrollHeight - journey.clientHeight) / (stages.length - 1);
      const nextIndex = isInternalScroll
        ? Math.min(
            stages.length - 1,
            Math.round(journey.scrollTop / Math.max(monthStep, 1)),
          )
        : stages.reduce((closestIndex, stage, index) => {
            const anchor = window.innerHeight * 0.32;
            const closestDistance = Math.abs(stages[closestIndex].getBoundingClientRect().top - anchor);
            const stageDistance = Math.abs(stage.getBoundingClientRect().top - anchor);
            return stageDistance < closestDistance ? index : closestIndex;
          }, 0);

      setActiveMonthIndex((currentIndex) => currentIndex === nextIndex ? currentIndex : nextIndex);
    };

    const scheduleUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateActiveMonth);
    };

    updateActiveMonth();
    journey.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      journey.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const moveToMonth = (index: number) => {
    const stage = monthRefs.current[index];
    if (!stage) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const journey = stage.closest<HTMLElement>(`.${styles.yearJourney}`);
    if (!journey) return;
    setActiveMonthIndex(index);

    if (journey.scrollHeight > journey.clientHeight) {
      const monthStep = (journey.scrollHeight - journey.clientHeight) / (calendarYear.length - 1);
      const top = index * monthStep;
      journey.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }

    stage.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section id="schedule" className={styles.roadmap} aria-labelledby="roadmap-title">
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
                    <span>{activity.number}</span>
                    <span>{activity.englishTitle}</span>
                  </span>
                  <span className={styles.activityPanelCopy}>
                    <small>{activity.label}</small>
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

          <div className={styles.yearJourney}>
            <aside className={styles.yearCompass} aria-label="월별 일정 탐색">
              <div className={styles.yearCompassSticky}>
                <div className={styles.yearCompassIntro}>
                  <span>2026 PROGRAMME</span>
                  <strong>모집에서 연합까지, 한 해의 흐름.</strong>
                </div>
                <strong key={activeMonthIndex} className={styles.yearCompassNumber} aria-hidden="true">
                  {String(activeMonthIndex + 1).padStart(2, "0")}
                  <small>/ 12</small>
                </strong>
                <span className={styles.srOnly} aria-live="polite">
                  {calendarYear[activeMonthIndex].koreanMonth}
                </span>

                <div
                  className={styles.monthIndex}
                  style={
                    {
                      "--year-progress": `${(activeMonthIndex / (calendarYear.length - 1)) * 100}%`,
                    } as CSSProperties
                  }
                >
                  <div className={styles.monthIndexGrid}>
                  {calendarYear.map((month, index) => (
                    <button
                      key={month.key}
                      type="button"
                      aria-label={`${month.koreanMonth} 일정 보기`}
                      aria-current={index === activeMonthIndex ? "step" : undefined}
                      onClick={() => moveToMonth(index)}
                    >
                      <span>{month.number}</span>
                      <strong>{month.month}</strong>
                    </button>
                  ))}
                  </div>
                </div>
              </div>
            </aside>

            <ol className={styles.monthScenes} aria-label="2026년 연간 주요 일정">
              {calendarYear.map((month, index) => {
                const isSceneStart = index === 0 || calendarYear[index - 1].sceneKey !== month.sceneKey;
                const sharedScene =
                  sharedCalendarScenes[month.sceneKey as keyof typeof sharedCalendarScenes];
                const scene = sharedScene ?? month;

                if (!isSceneStart) {
                  return (
                    <li
                      id={`year-month-${month.key}`}
                      key={month.key}
                      ref={(element) => {
                        monthRefs.current[index] = element;
                      }}
                      className={styles.monthSceneStep}
                      data-month-index={index}
                      aria-label={`${month.koreanMonth}, ${scene.title} 일정 계속`}
                    />
                  );
                }

                const isActiveScene = calendarYear[activeMonthIndex].sceneKey === month.sceneKey;

                return (
                  <li
                    id={`year-month-${month.key}`}
                    key={month.key}
                    ref={(element) => {
                      monthRefs.current[index] = element;
                    }}
                    className={styles.monthScene}
                    data-month={month.key}
                    data-tone={scene.tone}
                    data-layout={scene.layout}
                    data-month-index={index}
                    data-active={isActiveScene ? "true" : undefined}
                    style={{ "--month-stack": index } as CSSProperties}
                  >
                    <header className={styles.monthSceneHeader}>
                      <h4>{scene.title}</h4>
                      <p>{scene.summary}</p>
                    </header>

                    <div className={styles.monthVisual}>
                      {scene.image ? <Image src={scene.image} alt="" fill sizes="(max-width: 768px) 100vw, 62vw" /> : null}
                      <span className={styles.monthVisualNumber} aria-hidden="true">{scene.number}</span>
                      <span className={styles.monthVisualCaption}>{scene.month} / 2026</span>
                    </div>

                    <ul className={styles.monthEvents}>
                      {scene.eventNumbers.map((eventNumber) => {
                        const event = calendarEvents.find(
                          (calendarEvent) => calendarEvent.number === eventNumber,
                        );
                        if (!event) return null;

                        return (
                          <li key={event.number}>
                            <span>{event.number}</span>
                            <small>{event.kind}</small>
                            <strong>{event.title}</strong>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </div>
    </section>
  );
}
