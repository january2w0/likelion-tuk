"use client"

import { useEffect, useRef, useState } from "react"

import { motionStandards } from "../_data/core-system"
import styles from "../design-system-v2.module.css"

type MotionId = (typeof motionStandards)[number]["id"]

function MotionPreview({ id, playing }: { id: MotionId; playing: boolean }) {
  return (
    <div className={styles.motionPreview} data-motion={id} data-playing={playing} aria-hidden="true">
      {id === "instant" ? <span className={styles.motionFocusTarget} /> : null}
      {id === "fast" ? <span className={styles.motionFeedbackChip}>Saved</span> : null}
      {id === "state" ? (
        <div className={styles.motionStateControl}>
          <span>List</span><span>Grid</span><i />
        </div>
      ) : null}
      {id === "layout" ? (
        <div className={styles.motionLayoutFrame}>
          <span /><span /><i />
        </div>
      ) : null}
      {id === "presence" ? (
        <div className={styles.motionPresenceEnter}>
          <div className={styles.motionPresenceExit}>
            <span /><span /><span />
          </div>
        </div>
      ) : null}
    </div>
  )
}

export function MotionReference() {
  const referenceRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const reference = referenceRef.current
    let inView = false

    const update = () => setPlaying(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    }, { threshold: 0.15 })

    if (reference) observer.observe(reference)
    document.addEventListener("visibilitychange", update)

    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  return (
    <div
      aria-label="모션 토큰 표 가로 스크롤 영역"
      className={`${styles.definitionTableWrap} ${styles.motionReference}`}
      ref={referenceRef}
      role="region"
      tabIndex={0}
    >
      <table className={`${styles.definitionTable} ${styles.motionTable}`}>
        <caption>Motion tokens</caption>
        <thead>
          <tr><th scope="col">Role</th><th scope="col">Preview</th><th scope="col">Token</th><th scope="col">Duration</th><th scope="col">Use</th></tr>
        </thead>
        <tbody>
          {motionStandards.map((item) => (
            <tr key={item.id}>
              <th scope="row">{item.name}</th>
              <td><MotionPreview id={item.id} playing={playing} /></td>
              <td><code>{item.token}</code></td>
              <td><code>{item.duration}</code></td>
              <td>{item.use}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className={styles.motionReducedNote}>Reduced motion에서는 애니메이션 대신 완료 상태를 즉시 보여줍니다.</p>
    </div>
  )
}
