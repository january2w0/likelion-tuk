"use client"

import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from "@/components/ui/table"
import { useEffect, useRef, useState } from "react"

import { motionStandards } from "../_data/core-system"
import styles from "../design-system.module.css"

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
      className={`${styles.definitionTableWrap} ${styles.motionReference}`}
      ref={referenceRef}
      data-surface="workbench"
    >
      <Table containerProps={{ role: "region", tabIndex: 0, "aria-label": "모션 토큰 표 가로 스크롤 영역" }} className={`${styles.definitionTable} ${styles.motionTable}`}>
        <TableCaption className={styles.visuallyHidden}>Motion tokens</TableCaption>
        <TableHeader>
          <TableRow><TableHead scope="col">Role</TableHead><TableHead scope="col">Preview</TableHead><TableHead scope="col">Token</TableHead><TableHead scope="col">Duration</TableHead><TableHead scope="col">Use</TableHead></TableRow>
        </TableHeader>
        <TableBody>
          {motionStandards.map((item) => (
            <TableRow key={item.id}>
              <TableHead scope="row">{item.name}</TableHead>
              <TableCell><MotionPreview id={item.id} playing={playing} /></TableCell>
              <TableCell><code>{item.token}</code></TableCell>
              <TableCell><code className={styles.referenceValue}>{item.duration}</code></TableCell>
              <TableCell>{item.use}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <p className={styles.motionReducedNote}>Reduced motion에서는 애니메이션 대신 완료 상태를 즉시 보여줍니다.</p>
    </div>
  )
}
