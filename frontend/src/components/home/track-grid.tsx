import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import homeStyles from "./home.module.css"

export type TrackGridItem = {
  code: string
  name: string
  description: string
  skills: string[]
  href: string
}

export function TrackGrid({ tracks }: { tracks: readonly TrackGridItem[] }) {
  return (
    <div className={homeStyles.trackGrid}>
      {tracks.map((track) => (
        <article
          key={track.code}
          className={homeStyles.trackCard}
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
