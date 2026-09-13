import { ActivityAccordion } from "@/components/home/activity-accordion";
import {
  AnnualTimeline,
  type AnnualTimelineEvent,
} from "@/components/home/annual-timeline";
import styles from "@/components/home/home.module.css";

const activities = [
  {
    number: "01",
    title: "주간 세션",
    englishTitle: "Weekly Session",
    label: "매주 배우고 실습하기",
    description:
      "각 학교의 트랙별 스터디에서 기초부터 실습까지 배우고, 매주 직접 코드를 작성하며 서비스 구현 역량을 쌓습니다.",
    image: "/images/likelion-official/weekly-session.jpg",
  },
  {
    number: "02",
    title: "아이디어톤",
    englishTitle: "Ideathon",
    label: "아이디어를 기획으로 발전시키기",
    description:
      "사용자 문제를 발견하고 해결 아이디어를 구체화해 프로토타입으로 만들며, 서비스의 실현 가능성을 검증합니다.",
    image: "/images/likelion-official/ideathon-awards.jpg",
  },
  {
    number: "03",
    title: "중앙 해커톤",
    englishTitle: "Central Hackathon",
    label: "아이디어를 서비스로 완성하기",
    description:
      "전국 아기사자들이 한자리에 모여 한 달간 준비한 서비스를 직접 구현하고 배포해 완성된 결과를 선보입니다.",
    image: "/images/likelion-official/story-make-hackathon.png",
  },
  {
    number: "04",
    title: "연합 해커톤",
    englishTitle: "Joint Hackathon",
    label: "학교의 경계를 넘어 협업하기",
    description:
      "권역과 대학의 경계를 넘어 팀을 이루고, 연합·기업 연계 주제에 맞는 새로운 서비스를 함께 만듭니다.",
    image: "/images/likelion-official/joint-hackathon.jpg",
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
 ] satisfies readonly AnnualTimelineEvent[];
export function RoadmapSection() {
  return (
    <section
      id="schedule"
      className={styles.roadmap}
      aria-labelledby="roadmap-title"
    >
        <div className={styles.sectionFrame}>
          <header className={styles.darkHeader}>
            <h2 id="roadmap-title">
              배움에서 실전까지
              <br />
              <span>아이디어를 완성하는 1년</span>
            </h2>
            <div className={styles.roadmapHeaderAside}>
              <p>
                <strong>주간 세션에서 기초를 다지고</strong>, 아이디어톤과 두 번의 해커톤에서
                배운 것을 서비스로 구현합니다. 배움과 실전이 한 해 동안 자연스럽게
                이어집니다.
              </p>
            </div>
          </header>

        <div className={styles.programmeBoard}>
          <ActivityAccordion activities={activities} />
        </div>

        <AnnualTimeline
          year={2026}
          events={calendarEvents}
          note="* 연간 일정은 변경될 수 있으며, 해당 시점에 상세 공지 및 가이드가 배포될 예정입니다."
        />
      </div>
    </section>
  );
}
