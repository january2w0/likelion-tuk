import type { CSSProperties } from "react"

import homeStyles from "./home.module.css"
import { cn } from "@/lib/utils"

export type AnnualTimelineEvent = {
  title: string
  start: number
  end: number
  type: "moment" | "period"
  track: number
}

export function AnnualTimeline({
  year,
  events,
  note,
  className,
}: {
  year: number
  events: readonly AnnualTimelineEvent[]
  note?: string
  className?: string
}) {
  const months = Array.from({ length: 12 }, (_, index) => index + 1)

  return (
    <>
      <section className={cn(homeStyles.yearFlowFrame, className)} aria-label={`${year}년 연간 일정`}>
        <div
          className={homeStyles.annualTimelineViewport}
          role="region"
          tabIndex={0}
          aria-label={`${year}년 월별 일정 가로 스크롤 영역`}
        >
          <div className={homeStyles.annualTimelineCanvas}>
            <ol className={homeStyles.annualTimelineMonths} aria-label={`${year}년 월별 일정`}>
              {months.map((month) => (
                <li key={month}><strong>{month}월</strong></li>
              ))}
            </ol>
            <div className={homeStyles.annualTimelineAxis} aria-hidden="true">
              {months.map((month) => <span key={month} />)}
            </div>
            <ol className={homeStyles.annualTimelineEvents} aria-label={`${year}년 연간 주요 일정`}>
              {events.map((event) => (
                <li
                  key={event.title}
                  data-event-type={event.type}
                  style={{
                    "--timeline-start": event.start,
                    "--timeline-span": event.end - event.start,
                    "--timeline-track": event.track,
                  } as CSSProperties}
                >
                  <strong>{event.title}</strong>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      {note ? <p className={homeStyles.annualTimelineNote}>{note}</p> : null}
    </>
  )
}
