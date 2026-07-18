import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import { SectionHeader } from "../_components/section-header";
import { SpecimenFrame } from "../_components/specimen-frame";
import { TokenCode } from "../_components/token-code";
import { TokenTable } from "../_components/token-table";
import {
  brandColors,
  elevationLevels,
  radiusSpecs,
  semanticColors,
  spacingTokens,
  surfaceColors,
  textColors,
  tokenAuthority,
  typographySpecs,
} from "../_data/tokens";
import { motionTokens } from "../_data/foundations";
import { LayoutSystemSpecimen } from "./system-foundations-specimen";

export function FoundationSpecimen() {
  return (
    <>
      <section>
        <SectionHeader
          title="Colors"
          id="colors"
          index="01"
          eyebrow="foundation"
        />
        <div className="mb-5 flex flex-col gap-1 rounded-md border border-primary/20 bg-primary/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-foreground">
            토큰 기준 원천
          </p>
          <div className="min-w-0 text-right">
            <code
              className="font-mono text-xs text-primary"
              title={tokenAuthority.source}
              translate="no"
            >
              tokens.ts
            </code>
            <p className="mt-1 text-xs text-muted-foreground">
              {tokenAuthority.rule}
            </p>
          </div>
        </div>
        <div className="ds-color-ribbon mb-8">
          {brandColors.map((color) => (
            <article key={color.token}>
              <div
                className="ds-color-pair"
                aria-label={`${color.name} 라이트와 다크 색상`}
              >
                <span style={{ backgroundColor: color.hex }} />
                <span style={{ backgroundColor: color.darkHex }} />
              </div>
              <div className="ds-color-copy">
                <h3>{color.name}</h3>
                <p>{color.role}</p>
                <TokenCode>{color.token}</TokenCode>
              </div>
            </article>
          ))}
        </div>

        <div className="grid gap-6">
          <TokenTable
            rows={surfaceColors}
            getRowKey={(row) => row.token}
            columns={[
              {
                header: "Token",
                render: (row) => (
                  <div className="flex items-center gap-3">
                    <span
                      className="size-6 rounded border border-border"
                      style={{ background: `var(${row.token})` }}
                    />
                    <TokenCode>{row.token}</TokenCode>
                  </div>
                ),
              },
              {
                header: "Light",
                render: (row) => (
                  <span className="font-mono text-xs text-muted-foreground">
                    {row.oklch}
                  </span>
                ),
              },
              {
                header: "Dark",
                render: (row) => (
                  <span className="font-mono text-xs text-muted-foreground">
                    {row.darkOklch}
                  </span>
                ),
              },
              {
                header: "Usage",
                render: (row) => (
                  <span className="text-muted-foreground">{row.desc}</span>
                ),
              },
            ]}
          />
          <TokenTable
            rows={[...textColors, ...semanticColors]}
            getRowKey={(row) => row.token}
            columns={[
              {
                header: "Token",
                render: (row) => (
                  <div className="flex items-center gap-3">
                    <span
                      className="size-6 rounded border border-border"
                      style={{ background: `var(${row.token})` }}
                    />
                    <TokenCode>{row.token}</TokenCode>
                  </div>
                ),
              },
              {
                header: "Light",
                render: (row) => (
                  <span className="font-mono text-xs text-muted-foreground">
                    {row.oklch}
                  </span>
                ),
              },
              {
                header: "Dark",
                render: (row) => (
                  <span className="font-mono text-xs text-muted-foreground">
                    {row.darkOklch}
                  </span>
                ),
              },
              {
                header: "Usage",
                render: (row) => (
                  <span
                    className={cn(
                      "text-muted-foreground",
                      "className" in row ? row.className : undefined,
                    )}
                  >
                    {"sample" in row ? row.sample : row.desc}
                  </span>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section>
        <SectionHeader
          title="Typography"
          id="typography"
          index="02"
          eyebrow="foundation"
        />
        <TokenTable
          rows={typographySpecs}
          getRowKey={(row) => row.token}
          columns={[
            {
              header: "Token",
              render: (row) => <TokenCode>{row.token}</TokenCode>,
            },
            {
              header: "Size",
              render: (row) => (
                <span className="font-mono text-xs text-muted-foreground">
                  {row.size}
                </span>
              ),
            },
            {
              header: "Weight",
              render: (row) => (
                <span className="font-mono text-xs text-muted-foreground">
                  {row.weight}
                </span>
              ),
            },
            {
              header: "Line",
              render: (row) => (
                <span className="font-mono text-xs text-muted-foreground">
                  {row.lineHeight}
                </span>
              ),
            },
            {
              header: "Usage",
              render: (row) => (
                <span className="text-muted-foreground">{row.use}</span>
              ),
            },
          ]}
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <SpecimenFrame
            title="홈 첫 문장"
            eyebrow="type scale"
            tokens={["text-5xl", "font-semibold", "text-balance"]}
          >
            <p className="max-w-xl text-4xl font-semibold leading-tight text-foreground text-balance sm:text-5xl">
              프로젝트 경험을 시스템으로 남깁니다.
            </p>
          </SpecimenFrame>
          <SpecimenFrame
            title="섹션 제목"
            eyebrow="type scale"
            tokens={["text-2xl", "letter-spacing-0"]}
          >
            <p className="text-2xl font-semibold text-foreground">
              활동과 산출물을 같은 기준으로 정리합니다
            </p>
          </SpecimenFrame>
          <SpecimenFrame
            title="Body & Caption"
            eyebrow="type scale"
            tokens={["text-sm", "text-xs", "font-mono"]}
          >
            <div className="flex flex-col gap-2">
              <p className="text-sm leading-relaxed text-muted-foreground">
                본문은 충분한 line-height와 muted foreground로 장시간 읽어도
                부담이 없게 유지합니다.
              </p>
              <p className="font-mono text-xs uppercase text-primary">
                caption / metadata / token
              </p>
            </div>
          </SpecimenFrame>
        </div>
      </section>

      <LayoutSystemSpecimen />

      <section>
        <SectionHeader
          title="Spacing System"
          id="spacing"
          index="03"
          eyebrow="foundation"
        />
        <TokenTable
          rows={spacingTokens}
          getRowKey={(row) => row.token}
          columns={[
            {
              header: "Token",
              render: (row) => <TokenCode>{row.token}</TokenCode>,
            },
            {
              header: "Value",
              render: (row) => (
                <span className="font-mono text-xs text-muted-foreground">
                  {row.value}
                </span>
              ),
            },
            {
              header: "Preview",
              render: (row) => (
                <div className="h-3 rounded-full bg-primary/20">
                  <div
                    className="h-3 rounded-full bg-primary"
                    style={{ width: row.value }}
                  />
                </div>
              ),
            },
            {
              header: "Usage",
              render: (row) => (
                <span className="text-muted-foreground">{row.use}</span>
              ),
            },
          ]}
        />
      </section>

      <section>
        <SectionHeader
          title="Elevation & Depth"
          id="elevation"
          index="04"
          eyebrow="foundation"
        />
        <div className="grid gap-4 md:grid-cols-5">
          {elevationLevels.map((level) => (
            <div
              key={level.className}
              className={cn(
                "rounded-lg bg-card p-5",
                level.className === "elevation-0" ? "border border-border" : "",
                level.className,
              )}
            >
              <span className="eyebrow mb-3 block">{level.className}</span>
              <h3 className="font-semibold text-foreground">{level.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {level.use}
              </p>
              <p className="mt-4 font-mono text-[10px] text-muted-foreground">
                {level.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          title="Shapes"
          id="shapes"
          index="05"
          eyebrow="foundation"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {radiusSpecs.map((radius) => (
            <SpecimenFrame
              key={radius.token}
              title={radius.token}
              description={radius.use}
              tokens={[radius.value]}
            >
              <div
                className="h-20 border border-border bg-muted/70"
                style={{ borderRadius: radius.display }}
              />
            </SpecimenFrame>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          title="Motion"
          id="motion"
          index="06"
          eyebrow="foundation"
        />
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <TokenTable
            rows={motionTokens}
            getRowKey={(row) => row.token}
            columns={[
              {
                header: "Token",
                render: (row) => <TokenCode>{row.token}</TokenCode>,
              },
              {
                header: "Value",
                render: (row) => (
                  <span className="font-mono text-xs text-muted-foreground">
                    {row.value}
                  </span>
                ),
              },
              {
                header: "Usage",
                render: (row) => (
                  <span className="text-muted-foreground">{row.use}</span>
                ),
              },
            ]}
          />
          <SpecimenFrame
            title="Motion Contract"
            description="모션은 장식보다 저장, 복사, 선택처럼 상태가 바뀌는 순간에 먼저 배정합니다."
            tokens={["feedback", "affordance"]}
          >
            <div className="grid gap-3">
              <Button type="button" variant="path" size="path">
                변경사항 저장
              </Button>
              <div className="rounded-lg bg-card p-5 elevation-1">
                <p className="text-sm font-semibold text-foreground">
                  상태 피드백
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  hover는 border와 색만 조정하고, 성공/오류 전환에 motion
                  budget을 우선 사용합니다.
                </p>
              </div>
            </div>
          </SpecimenFrame>
        </div>
      </section>
    </>
  );
}
