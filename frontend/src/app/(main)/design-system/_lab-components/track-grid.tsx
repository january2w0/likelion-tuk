import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { CSSProperties } from "react"

import homeStyles from "@/components/home/home.module.css"

export type HomeTrackItem = {
  code: string
  name: string
  description: string
  skills: string[]
  href: string
}

export function HomeTrackGrid({ tracks }: { tracks: HomeTrackItem[] }) {
  return (
    <div className={homeStyles.trackGrid}>
      {tracks.map((track, index) => (
        <article
          key={track.code}
          className={homeStyles.trackCard}
          style={{ "--track-index": index } as CSSProperties}
        >
          <div className={homeStyles.trackGlyph} aria-hidden="true">{track.code}</div>
          <h3>{track.name}</h3>
          <p>{track.description}</p>
          <ul className={homeStyles.trackSkills} aria-label={`${track.name} 주요 학습 영역`}>
            {track.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
          <Link href={track.href} aria-label={`${track.name} 트랙 자세히 보기`}>
            커리큘럼 보기 <ArrowUpRight aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  )
}
