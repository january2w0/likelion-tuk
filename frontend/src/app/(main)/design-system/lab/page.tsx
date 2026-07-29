import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft, FlaskConical } from "lucide-react"

import { DesignSystemRail } from "../_components/design-system-rail"
import { designSystemNavigation } from "../_data/navigation"
import { AuthDialogComponentSpecimen } from "../_specimens/auth-dialog-component-specimen"
import {
  ActivityAccordionComponentSpecimen,
  AnnualTimelineComponentSpecimen,
  ProjectGalleryComponentSpecimen,
  StorySwitcherComponentSpecimen,
  TrackGridComponentSpecimen,
} from "../_specimens/component-unit-specimens"
import { DocsCodeBlockComponentSpecimen } from "../_specimens/docs-code-block-component-specimen"
import { HeroTitleComponentSpecimen } from "../_specimens/hero-title-component-specimen"
import styles from "../design-system-v2.module.css"

export const metadata: Metadata = {
  title: "패턴 랩 | LIKELION TUK",
  description: "Core 위에서 실제 제품 맥락과 조합을 검증하는 LIKELION TUK 디자인 시스템 패턴 랩",
}

export default function DesignSystemLabPage() {
  return (
    <div className={styles.page} data-surface="stage">
      <a href="#system-content" className={styles.skipLink}>
        패턴 랩 본문으로 이동
      </a>

      <div className={styles.systemShell}>
        <DesignSystemRail groups={designSystemNavigation} />

        <main id="system-content" className={styles.content}>
          <header className={styles.hero}>
            <div className={styles.heroInner}>
              <div className={styles.heroStatus}>
                <i className={styles.statusDot} aria-hidden="true" />
                <span>DESIGN SYSTEM / PATTERN LAB</span>
                <span>08 LIVE PATTERNS</span>
              </div>
              <div className={styles.heroGrid}>
                <div>
                  <h1><span>Pattern Lab</span></h1>
                  <p className={styles.heroLead}>
                    Core의 값과 컴포넌트가 실제 제품 맥락에서 어떻게 조합되는지 확인합니다.
                    화면을 복제하는 대신 반복 가능한 경계와 동작을 검증합니다.
                  </p>
                </div>
                <div className={styles.heroActions}>
                  <a href="#patterns" className={styles.primaryLink}>
                    <FlaskConical aria-hidden="true" /> 패턴 보기
                  </a>
                  <Link href="/design-system" className={styles.secondaryLink}>
                    <ArrowLeft aria-hidden="true" /> Core reference
                  </Link>
                </div>
              </div>
            </div>
          </header>

          <section id="patterns" className={styles.patternSection}>
            <div className={styles.patternIntro}>
              <header className={styles.sectionHeader}>
                <div className={styles.sectionKicker}>
                  <span>03</span>
                  <span>Patterns</span>
                </div>
                <div className={styles.sectionHeadingCopy}>
                  <h2>조합의 경계를 실제 화면으로 검증합니다.</h2>
                  <p>
                    Pattern은 새로운 기본 컴포넌트가 아닙니다. Core를 조합해 반복되는 제품 문제를
                    해결하고, preview·code·origin·boundary를 한 단위로 남깁니다.
                  </p>
                </div>
              </header>

              <dl className={styles.patternContract}>
                <div>
                  <dt>Depends on</dt>
                  <dd>Foundations + Components</dd>
                </div>
                <div>
                  <dt>Exhibition</dt>
                  <dd>Preview · Code · Origin · Boundary</dd>
                </div>
                <div>
                  <dt>Admission</dt>
                  <dd>실제 사용 또는 제품 source와 동일한 추출</dd>
                </div>
              </dl>
            </div>

            <div className={`ds-scope ${styles.labSpecimenScope}`}>
              <div className="ds-content">
                <HeroTitleComponentSpecimen />
                <DocsCodeBlockComponentSpecimen />
                <AuthDialogComponentSpecimen />
                <StorySwitcherComponentSpecimen />
                <ActivityAccordionComponentSpecimen />
                <AnnualTimelineComponentSpecimen />
                <ProjectGalleryComponentSpecimen />
                <TrackGridComponentSpecimen />
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
