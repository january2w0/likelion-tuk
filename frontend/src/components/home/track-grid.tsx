import Link from "next/link"
import { AlignLeft, ArrowDown, Menu, MousePointer2, Square, Table2, Type } from "lucide-react"
import homeStyles from "./home.module.css"

export type TrackGridItem = {
  code: string
  name: string
  description: string
  skills: string[]
  href: string
}

function LandingPreview({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={homeStyles.trackPreview} data-mobile={mobile || undefined}>
      <div className={homeStyles.trackPreviewNav}>
        <i className={homeStyles.trackDesignMark} /><Menu />
      </div>
      <div className={homeStyles.trackPreviewBody}>
        <div className={homeStyles.trackPreviewHorizon} />
        <div className={homeStyles.trackPreviewAction}><ArrowDown /></div>
      </div>
    </div>
  )
}

function TrackArtwork({ code }: { code: string }) {
  if (code === "PD") {
    return (
      <div className={homeStyles.trackDesignScene}>
        <div className={homeStyles.trackDesignGuides} />
        <div className={homeStyles.trackDesignBoard}>
          <div className={homeStyles.trackDesignTools}><MousePointer2 /><Type /><Square /><AlignLeft /></div>
          <div className={homeStyles.trackDesignSelection}>
            <svg className={homeStyles.trackDesignOutline} viewBox="0 0 1080 548" fill="none">
              <path d="M2 2H384V410H770V546H310V210L2 16Z M758 2H1078V16L758 210Z" />
            </svg>
            <i /><i /><i /><i />
          </div>
          <div className={homeStyles.trackDesignRulers} />
          <MousePointer2 className={homeStyles.trackDesignCursor} />
        </div>
        <div className={homeStyles.trackDesignSwatches}><span /><span /><span /><span /></div>
      </div>
    )
  }

  if (code === "FE") {
    return (
      <div className={homeStyles.trackResponsiveScene}>
        <LandingPreview />
        <div className={homeStyles.trackMobilePreview}>
          <div className={homeStyles.trackEdgeLight} />
          <LandingPreview mobile />
        </div>
      </div>
    )
  }

  return (
    <div className={homeStyles.trackDataScene}>
      {['projects', 'members', 'sessions', 'articles'].map((table) => (
        <div className={homeStyles.trackDataRow} key={table}>
          <span className={homeStyles.trackDataTable}><Table2 />{table}</span>
          <span className={homeStyles.trackDataConnection}><i /></span>
          <span className={homeStyles.trackDataEndpoint}>/api/{table}</span>
          <span className={homeStyles.trackDataConnection}><i /></span>
        </div>
      ))}
    </div>
  )
}

export function TrackGrid({ tracks }: { tracks: readonly TrackGridItem[] }) {
  return (
    <div className={homeStyles.trackGrid}>
      {tracks.map((track) => (
        <article
          key={track.code}
          className={homeStyles.trackCard}
          data-track={track.code}
        >
          {track.code === "PD" && <div className={homeStyles.trackEdgeLight} aria-hidden="true" />}
          <div className={homeStyles.trackArtwork} aria-hidden="true">
            <TrackArtwork code={track.code} />
          </div>
          <div className={homeStyles.trackCopy}>
            <h3>{track.name}</h3>
            <p>{track.description}</p>
            <ul className={homeStyles.trackSkills} aria-label={`${track.name} 주요 학습 영역`}>
              {track.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
          <Link className={homeStyles.trackCardLink} href={track.href} aria-label={`${track.name} 트랙 자세히 보기`} />
        </article>
      ))}
    </div>
  )
}
