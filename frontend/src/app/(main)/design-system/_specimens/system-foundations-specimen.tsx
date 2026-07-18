import Image from "next/image"
import { FileText, ImageIcon, LayoutGrid, Type } from "lucide-react"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const voiceRules = [
  ["먼저 쓰는 말", "14기 모집 · 정규 세션 · 팀 프로젝트 · 데모데이 · 운영진 위키"],
  ["피하는 말", "혁신 · 시너지 · 새로운 경험 · 압도적인 성장처럼 근거 없는 추상어"],
  ["문장 방식", "짧은 한국어 문장으로 대상, 현재 상태와 다음 행동을 순서대로 적습니다."],
] as const

const pageTypes = [
  ["소개", "한 개의 대표 장면 → 활동 증거 → 프로젝트 → 참여 방법"],
  ["탐색", "검색과 필터 → 결과 수 → 비교 가능한 목록 → 빈 결과"],
  ["상세", "제목과 상태 → 본문과 산출물 → 팀 정보 → 외부 행동"],
  ["문서", "목차와 검색 → 읽기 본문 → 편집 상태 → 이전·다음 문서"],
  ["운영", "기간과 판단 기준 → 예외 항목 → 처리 행동 → 변경 기록"],
] as const

const responsiveContracts = [
  ["320", "한 열 · 16px 바깥 여백 · 표는 정보 행으로 전환"],
  ["768", "두 열 허용 · 24px 바깥 여백 · 보조 패널을 본문 아래 배치"],
  ["1280+", "12열 · 최대 1152px · 본문과 정보 허브를 분리"],
] as const

export function BrandSystemSpecimen() {
  return (
    <section>
        <SectionHeader title="브랜드 언어" id="identity" index="01" eyebrow="identity" />
        <div className="ds-brand-board">
          <div className="ds-brand-lockup">
            <Image
              src="/likelion_logo1.png"
              alt="멋쟁이사자처럼 한국공학대학교 심볼"
              width={72}
              height={72}
              priority
            />
            <div>
              <p>멋쟁이사자처럼</p>
              <strong>한국공학대학교</strong>
            </div>
          </div>
          <p className="ds-brand-statement">
            차가운 제품 표면 위에
            <br />
            학생들의 작업을 남깁니다.
          </p>
          <dl className="ds-brand-definition">
            <div>
              <dt>기억할 인상</dt>
              <dd>정확함 · 젊음 · 제작 과정 · 공개된 결과</dd>
            </div>
            <div>
              <dt>시각적 증거</dt>
              <dd>실제 프로젝트, 세션 자료, 사람, 수정 기록</dd>
            </div>
            <div>
              <dt>금지하는 기본값</dt>
              <dd>추상 mesh 썸네일, 의미 없는 glow, 같은 모양의 카드 반복</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <SpecimenFrame
            title="콘텐츠와 문체"
            description="브랜드는 문장 안의 명사와 동사에서도 반복되어야 합니다."
          >
            <dl className="ds-rule-rows">
              {voiceRules.map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </SpecimenFrame>

          <SpecimenFrame
            title="표현 재료"
            description="같은 아이콘과 이미지 규칙을 모든 페이지에서 공유합니다."
          >
            <ul className="ds-material-list">
              <li>
                <Type aria-hidden="true" />
                <span><strong>타입</strong> 한국어는 Pretendard, 경로와 토큰은 Geist Mono</span>
              </li>
              <li>
                <LayoutGrid aria-hidden="true" />
                <span><strong>아이콘</strong> Lucide 한 종류, 기본 16px·1.5px stroke</span>
              </li>
              <li>
                <ImageIcon aria-hidden="true" />
                <span><strong>이미지</strong> 실제 산출물 우선, 비율과 대체 텍스트 고정</span>
              </li>
              <li>
                <FileText aria-hidden="true" />
                <span><strong>문서</strong> 제목, 수정일, 권한과 다음 행동을 함께 표시</span>
              </li>
            </ul>
          </SpecimenFrame>
        </div>
    </section>
  )
}

export function LayoutSystemSpecimen() {
  return (
    <section>
        <SectionHeader title="레이아웃" id="layout" index="04" eyebrow="foundation" />
        <SpecimenFrame
          title="페이지 그리드"
          description="페이지 바깥, 공통 컨테이너, 읽기 본문을 세 단계로 나눕니다."
          tokens={["16 / 24px gutter", "12 columns", "max 1152px", "65ch body"]}
        >
          <div className="ds-layout-map" aria-label="12열 페이지 그리드 예시">
            <div className="ds-layout-columns" aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
            </div>
            <div className="ds-layout-layer ds-layout-layer-page">
              <span>page field</span>
              <strong>화면 전체 배경</strong>
            </div>
            <div className="ds-layout-layer ds-layout-layer-container">
              <span>container</span>
              <strong>최대 1152px · 12열</strong>
            </div>
            <div className="ds-layout-layer ds-layout-layer-reading">
              <span>reading measure</span>
              <strong>본문 45–65자</strong>
            </div>
          </div>
        </SpecimenFrame>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.18fr_0.82fr]">
          <SpecimenFrame
            title="페이지 유형"
            description="페이지마다 다른 장식을 만들지 않고 목적에 맞는 구조를 선택합니다."
          >
            <dl className="ds-page-type-list">
              {pageTypes.map(([type, structure]) => (
                <div key={type}>
                  <dt>{type}</dt>
                  <dd>{structure}</dd>
                </div>
              ))}
            </dl>
          </SpecimenFrame>

          <SpecimenFrame
            title="화면 폭 계약"
            description="정보를 숨기지 않고 열 수와 배치만 바꿉니다."
          >
            <dl className="ds-responsive-contracts">
              {responsiveContracts.map(([width, behavior]) => (
                <div key={width}>
                  <dt>{width}</dt>
                  <dd>{behavior}</dd>
                </div>
              ))}
            </dl>
          </SpecimenFrame>
        </div>
    </section>
  )
}
