"use client"

import { useMemo, useState } from "react"
import { ArrowRight, CheckCircle } from "@phosphor-icons/react"
import {
  READINESS_QUESTIONS,
  calculateReadinessScore,
  type ReadinessPillar,
} from "@/lib/landing-pages/calculators"
import { LeadCaptureDrawer } from "./LeadCaptureDrawer"

const PILLAR_LABELS: Record<ReadinessPillar, string> = {
  data: "Data Hygiene",
  process: "Process Repeatability",
  integration: "Integration APIs",
  governance: "Governance & Ownership",
}

const DEFAULT_ANSWERS: Record<string, number> = {
  "q1-data-storage": 1,
  "q2-knowledge-docs": 1,
  "q3-volume": 2,
  "q4-response-sla": 1,
  "q5-api-access": 2,
  "q6-channels": 2,
  "q7-governance": 1,
  "q8-sponsor": 2,
}

export function ReadinessAssessment({
  sourcePage = "/ai-readiness-guide-2027",
}: {
  sourcePage?: string
}) {
  const [answers, setAnswers] = useState<Record<string, number>>(DEFAULT_ANSWERS)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const result = useMemo(() => calculateReadinessScore(answers), [answers])

  const prefilledNotes = [
    "2027 Business AI Readiness Assessment Result:",
    `- Overall Readiness Score: ${result.totalScore}/100`,
    `- Maturity Tier: ${result.tier}`,
    `- Data Hygiene: ${result.pillarScores.data}%`,
    `- Process Repeatability: ${result.pillarScores.process}%`,
    `- Integration APIs: ${result.pillarScores.integration}%`,
    `- Governance & Ownership: ${result.pillarScores.governance}%`,
    "Requested: Tailored 2027 PDF Execution Checklist.",
  ].join("\n")

  return (
    <div
      id="readiness-assessment"
      className="rounded-2xl border border-[#E5E2DC] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E2DC] pb-5">
        <div>
          <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
            Interactive 8-Question Diagnostic · Ungated
          </p>
          <h2 className="font-editorial mt-1 text-2xl text-[#141413] sm:text-3xl">
            Business AI Readiness Assessment (2027 Rubric)
          </h2>
        </div>
        <div className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] px-4 py-2.5 text-right">
          <p className="font-mono-tabular text-[10px] tracking-wider text-[#57534E] uppercase">
            Live Score
          </p>
          <p className="font-mono-tabular text-2xl font-bold text-[#0F5132]">
            {result.totalScore}
            <span className="text-sm font-normal text-[#78716C]">/100</span>
          </p>
        </div>
      </div>

      {/* Questions List */}
      <div className="mt-6 space-y-6">
        {READINESS_QUESTIONS.map((q, qIndex) => {
          const selectedOption = answers[q.id] ?? 1
          return (
            <fieldset
              key={q.id}
              className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6]/60 p-4 sm:p-5"
            >
              <legend className="sr-only">{q.prompt}</legend>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#B45309] uppercase">
                  Question 0{qIndex + 1} · {q.pillarLabel}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#141413] sm:text-base">
                {q.prompt}
              </p>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const active = selectedOption === optIdx
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] ${
                        active
                          ? "border-[#0F5132] bg-white ring-1 ring-[#0F5132]"
                          : "border-[#E5E2DC] bg-white/80 hover:border-[#0F5132]/50"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-[#141413] sm:text-sm">
                          {opt.label}
                        </span>
                        {active && (
                          <CheckCircle
                            size={16}
                            weight="fill"
                            className="shrink-0 text-[#15803D]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <span className="mt-1 text-xs leading-5 text-[#57534E]">
                        {opt.detail}
                      </span>
                    </button>
                  )
                })}
              </div>
            </fieldset>
          )
        })}
      </div>

      {/* Live Score & Maturity Tier Output */}
      <div
        aria-live="polite"
        className="mt-8 rounded-xl border border-[#0F5132]/25 bg-[#FAF9F6] p-6"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Calculated Maturity Tier
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-editorial text-4xl text-[#141413]">
                {result.tier}
              </span>
              <span className="font-mono-tabular rounded-full border border-[#0F5132]/25 bg-[#ECFDF5] px-3 py-0.5 text-sm font-bold text-[#0F5132]">
                {result.totalScore} / 100
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#57534E]">
              {result.tierSummary}
            </p>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#57534E] uppercase">
              4-Pillar Readiness Breakdown
            </p>
            {(Object.keys(PILLAR_LABELS) as ReadinessPillar[]).map((pillar) => {
              const pct = result.pillarScores[pillar]
              return (
                <div key={pillar}>
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-[#141413]">
                      {PILLAR_LABELS[pillar]}
                    </span>
                    <span className="font-mono-tabular text-[#0F5132]">
                      {pct}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${PILLAR_LABELS[pillar]} score`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={pct}
                    className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E5E2DC]"
                  >
                    <div
                      className="h-full rounded-full bg-[#0F5132] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}

            <div className="mt-4 rounded-lg border border-[#E5E2DC] bg-white p-3.5 text-xs leading-5 text-[#141413]">
              <strong className="font-semibold text-[#0F5132]">
                Recommended 90-Day Priority:
              </strong>{" "}
              {result.recommendedAction}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0F5132] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
        >
          <span>Email My Tailored 2027 PDF Execution Checklist</span>
          <ArrowRight size={16} weight="bold" aria-hidden="true" />
        </button>
      </div>

      <LeadCaptureDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Get Your Tailored 2027 Execution Checklist"
        subtitle="We attach your exact 4-pillar diagnostic so our architects send a checklist built for your stack and maturity tier."
        sourcePage={sourcePage}
        summaryItems={[
          { label: "Readiness Score", value: `${result.totalScore}/100` },
          { label: "Maturity Tier", value: result.tier },
          { label: "Data / Process", value: `${result.pillarScores.data}% / ${result.pillarScores.process}%` },
          { label: "APIs / Governance", value: `${result.pillarScores.integration}% / ${result.pillarScores.governance}%` },
        ]}
        prefilledNotes={prefilledNotes}
        submitLabel="Send My 2027 Execution Checklist"
      />
    </div>
  )
}
