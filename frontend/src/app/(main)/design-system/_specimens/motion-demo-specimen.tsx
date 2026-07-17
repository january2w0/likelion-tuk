import { AccordionMotionDemo } from "../_client-specimens/accordion-motion-demo"
import { CarouselModalMotionDemo } from "../_client-specimens/carousel-modal-motion-demo"
import { CopyFeedbackMotionDemo } from "../_client-specimens/copy-feedback-motion-demo"
import { CoverflowMotionDemo } from "../_client-specimens/coverflow-motion-demo"
import { HeroTypingMotionDemo } from "../_client-specimens/hero-typing-motion-demo"
import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

export function MotionDemoSpecimen() {
  return (
    <section>
      <SectionHeader title="Motion Interaction Demos" id="motion-demos" index="L-01" eyebrow="lab" />
      <div className="grid gap-6">
        <SpecimenFrame
          title="Hero Typing"
          description="홈 히어로의 타이핑 텍스트와 cursor pulse를 실제 timer 기반 client specimen으로 검수합니다."
          tokens={["useEffect", "setInterval", "brand-word"]}
        >
          <HeroTypingMotionDemo />
        </SpecimenFrame>

        <SpecimenFrame
          title="Accordion Motion"
          description="About 세로 아코디언과 활동 카드 확장의 height reveal, border emphasis, hover/focus 전환을 검수합니다."
          tokens={["useState", "grid-rows", "--ease-spring"]}
        >
          <AccordionMotionDemo />
        </SpecimenFrame>

        <SpecimenFrame
          title="Coverflow Motion"
          description="홈 프로젝트 프리뷰의 자동 롤링, hover pause, 3D transform, arrow navigation을 검수합니다."
          tokens={["setInterval", "rotateY", "hover pause"]}
        >
          <CoverflowMotionDemo />
        </SpecimenFrame>

        <div className="grid gap-6 lg:grid-cols-2">
          <SpecimenFrame
            title="Carousel Modal"
            description="아카이브 활동 모달의 entrance, current image index, dots, previous/next controls를 검수합니다."
            tokens={["modal scale", "carousel", "dots"]}
          >
            <CarouselModalMotionDemo />
          </SpecimenFrame>

          <SpecimenFrame
            title="Copy Feedback"
            description="Docs code block과 token copy의 clipboard feedback, icon swap, temporary success state를 검수합니다."
            tokens={["navigator.clipboard", "copy success"]}
          >
            <CopyFeedbackMotionDemo />
          </SpecimenFrame>
        </div>
      </div>
    </section>
  )
}
