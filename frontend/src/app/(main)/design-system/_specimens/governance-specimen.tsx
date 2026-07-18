import { CheckCircle2, XCircle } from "lucide-react"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"
import { TokenCode } from "../_components/token-code"
import { TokenTable } from "../_components/token-table"
import { breakpoints } from "../_data/tokens"
import { designRules } from "../_data/foundations"

export function GovernanceSpecimen() {
  return (
    <>
      <section>
        <SectionHeader title="Do's and Don'ts" id="guidelines" index="19" eyebrow="governance" />
        <div className="grid gap-6 md:grid-cols-2">
          {designRules.map((rule) => (
            <SpecimenFrame key={rule.type} title={rule.type === "Do" ? "적용" : "제외"} className={rule.type === "Do" ? "border-secondary/25" : "border-destructive/20"}>
              <ul className="flex flex-col gap-3">
                {rule.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    {rule.type === "Do" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-secondary" /> : <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SpecimenFrame>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Responsive Behavior" id="responsive" index="20" eyebrow="governance" />
        <TokenTable
          rows={breakpoints}
          getRowKey={(row) => row.name}
          columns={[
            { header: "Range", render: (row) => <TokenCode>{row.name}</TokenCode> },
            { header: "Width", render: (row) => <span className="font-mono text-xs text-muted-foreground">{row.width}</span> },
            { header: "Behavior", render: (row) => <span className="text-muted-foreground">{row.changes}</span> },
          ]}
        />
      </section>
    </>
  )
}
