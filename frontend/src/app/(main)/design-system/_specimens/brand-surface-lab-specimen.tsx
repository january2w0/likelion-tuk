import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const surfaceLimits = [
  "Core primitive의 기본 배경으로 쓰지 않는다.",
  "홈 첫 화면에서는 대표 CTA 또는 미디어 fallback 중 하나만 선택한다.",
  "실제 산출물 이미지가 있으면 mesh fallback보다 실제 이미지를 우선한다.",
] as const

export function BrandSurfaceLabSpecimen() {
  return (
    <section>
      <SectionHeader title="Brand Surface Experiments" id="brand-surfaces" index="L-03" eyebrow="lab" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <SpecimenFrame
          title="Premium mesh surface"
          description="대표 CTA와 산출물 fallback 후보입니다. production 기준이 아니라 사용량을 제한하는 실험 표면입니다."
          tokens={[".bg-premium-mesh", ".bg-noise-overlay", "Lab"]}
        >
          <div className="relative min-h-56 overflow-hidden rounded-xl border border-white/15 bg-premium-mesh p-6">
            <div className="absolute inset-0 bg-noise-overlay opacity-[0.06]" />
            <div className="absolute inset-x-6 top-0 h-px bg-white/55" />
            <div className="relative z-10 flex min-h-44 flex-col justify-between">
              <div>
                <p className="eyebrow mb-3 text-slate-800">fallback media only</p>
                <p className="max-w-md text-3xl font-semibold leading-tight text-slate-950 text-balance">실제 산출물이 없을 때만 쓰는 브랜드 표면.</p>
              </div>
              <span className="w-fit rounded-full bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white">Lab only</span>
            </div>
          </div>
        </SpecimenFrame>

        <div className="grid gap-6">
          <SpecimenFrame
            title="Gradient word mark"
            description="히어로의 브랜드 키워드처럼 한 단어만 강조하는 실험입니다."
            tokens={[".gradient-text", "Lab"]}
          >
            <p className="text-3xl font-semibold leading-tight text-white text-balance">
              함께 만드는 <span className="gradient-text">LIKELION</span>
            </p>
          </SpecimenFrame>

          <SpecimenFrame title="Promotion limits" description="이 조건을 만족하지 못하면 Core로 승격하지 않습니다." tokens={["gate"]}>
            <ul className="grid gap-3">
              {surfaceLimits.map((limit) => (
                <li key={limit} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" />
                  <span>{limit}</span>
                </li>
              ))}
            </ul>
          </SpecimenFrame>
        </div>
      </div>
    </section>
  )
}
