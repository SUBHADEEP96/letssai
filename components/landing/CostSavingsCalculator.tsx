"use client"

import { useMemo, useState } from "react"
import { ArrowRight } from "@phosphor-icons/react"
import {
  DEFAULT_COST_SAVINGS_INPUT,
  calculateCostSavings,
  formatINR,
} from "@/lib/landing-pages/calculators"
import { LeadCaptureDrawer } from "./LeadCaptureDrawer"

interface CostSavingsCalculatorProps {
  sourcePage?: string
  compact?: boolean
}

function sliderTrackStyle(value: number, min: number, max: number) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  return {
    background: `linear-gradient(to right, #0F5132 0%, #15803D ${pct}%, #E5E2DC ${pct}%, #E5E2DC 100%)`,
  }
}

export function CostSavingsCalculator({
  sourcePage = "/reduce-business-operating-costs-ai-2027",
  compact = false,
}: CostSavingsCalculatorProps) {
  const [monthlyOpex, setMonthlyOpex] = useState(
    DEFAULT_COST_SAVINGS_INPUT.monthlyOpex
  )
  const [automatablePercent, setAutomatablePercent] = useState(
    DEFAULT_COST_SAVINGS_INPUT.automatablePercent
  )
  const [reductionPercent, setReductionPercent] = useState(
    DEFAULT_COST_SAVINGS_INPUT.reductionPercent
  )
  const [monthlyAiCost, setMonthlyAiCost] = useState(
    DEFAULT_COST_SAVINGS_INPUT.monthlyAiCost
  )
  const [drawerOpen, setDrawerOpen] = useState(false)

  const result = useMemo(
    () =>
      calculateCostSavings({
        monthlyOpex,
        automatablePercent,
        reductionPercent,
        monthlyAiCost,
      }),
    [monthlyOpex, automatablePercent, reductionPercent, monthlyAiCost]
  )

  const clampedBarPercent = Math.min(
    100,
    Math.max(0, result.overallReductionPercent)
  )

  const prefilledNotes = [
    "AI Cost Savings Calculator Scenario:",
    `- Monthly operating expenses: ${formatINR(monthlyOpex)}`,
    `- Automatable process share: ${automatablePercent}% (${formatINR(result.automatableSpend)}/mo)`,
    `- Target reduction within automatable processes: ${reductionPercent}%`,
    `- Estimated monthly AI running cost: ${formatINR(monthlyAiCost)}`,
    `- Projected net monthly savings: ${formatINR(result.netMonthlySavings)}`,
    `- Projected net annual savings: ${formatINR(result.netAnnualSavings)}`,
    `- Overall operating cost reduction: ${result.overallReductionPercent.toFixed(1)}%`,
  ].join("\n")

  return (
    <div
      id="cost-savings-calculator"
      className={`rounded-2xl border border-[#E5E2DC] bg-white ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      {/* Header matching reference card */}
      <div className="border-b border-[#E5E2DC] pb-4">
        <p className="font-mono-tabular text-[11px] font-medium tracking-[0.08em] text-[#57534E]">
          LetssAI · Illustrative AI savings calculator
        </p>
        <h2 className="font-editorial mt-1 text-2xl leading-tight text-[#141413] sm:text-[1.85rem]">
          How much could your business save with AI?
        </h2>
      </div>

      {/* 4 Interactive Sliders */}
      <div className="mt-6 space-y-5">
        {/* Slider 1 */}
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label
              htmlFor="slider-monthly-opex"
              className="text-sm font-medium text-[#141413]"
            >
              Monthly operating expenses
            </label>
            <span className="font-mono-tabular text-sm font-semibold text-[#141413]">
              {formatINR(monthlyOpex)}
            </span>
          </div>
          <input
            id="slider-monthly-opex"
            type="range"
            min={100_000}
            max={5_000_000}
            step={50_000}
            value={monthlyOpex}
            onChange={(e) => setMonthlyOpex(Number(e.target.value))}
            aria-valuemin={100_000}
            aria-valuemax={5_000_000}
            aria-valuenow={monthlyOpex}
            aria-valuetext={formatINR(monthlyOpex)}
            style={sliderTrackStyle(monthlyOpex, 100_000, 5_000_000)}
            className="editorial-slider mt-2.5 w-full"
          />
          <div className="font-mono-tabular mt-1 flex justify-between text-[11px] text-[#78716C]">
            <span>₹1,00,000</span>
            <span>₹50,00,000</span>
          </div>
        </div>

        {/* Slider 2 */}
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label
              htmlFor="slider-automatable-pct"
              className="text-sm font-medium text-[#141413]"
            >
              Expenses associated with automatable processes
            </label>
            <span className="font-mono-tabular text-sm font-semibold text-[#141413]">
              {automatablePercent}%
            </span>
          </div>
          <input
            id="slider-automatable-pct"
            type="range"
            min={10}
            max={90}
            step={5}
            value={automatablePercent}
            onChange={(e) => setAutomatablePercent(Number(e.target.value))}
            aria-valuemin={10}
            aria-valuemax={90}
            aria-valuenow={automatablePercent}
            aria-valuetext={`${automatablePercent} percent`}
            style={sliderTrackStyle(automatablePercent, 10, 90)}
            className="editorial-slider mt-2.5 w-full"
          />
          <div className="font-mono-tabular mt-1 flex justify-between text-[11px] text-[#78716C]">
            <span>10%</span>
            <span>90%</span>
          </div>
        </div>

        {/* Slider 3 */}
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label
              htmlFor="slider-reduction-pct"
              className="text-sm font-medium text-[#141413]"
            >
              Achievable cost reduction within those processes
            </label>
            <span className="font-mono-tabular text-sm font-semibold text-[#141413]">
              {reductionPercent}%
            </span>
          </div>
          <input
            id="slider-reduction-pct"
            type="range"
            min={10}
            max={70}
            step={5}
            value={reductionPercent}
            onChange={(e) => setReductionPercent(Number(e.target.value))}
            aria-valuemin={10}
            aria-valuemax={70}
            aria-valuenow={reductionPercent}
            aria-valuetext={`${reductionPercent} percent`}
            style={sliderTrackStyle(reductionPercent, 10, 70)}
            className="editorial-slider mt-2.5 w-full"
          />
          <div className="font-mono-tabular mt-1 flex justify-between text-[11px] text-[#78716C]">
            <span>10%</span>
            <span>70%</span>
          </div>
        </div>

        {/* Slider 4 */}
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label
              htmlFor="slider-ai-running-cost"
              className="text-sm font-medium text-[#141413]"
            >
              Estimated monthly AI running costs
            </label>
            <span className="font-mono-tabular text-sm font-semibold text-[#141413]">
              {formatINR(monthlyAiCost)}
            </span>
          </div>
          <input
            id="slider-ai-running-cost"
            type="range"
            min={5_000}
            max={250_000}
            step={5_000}
            value={monthlyAiCost}
            onChange={(e) => setMonthlyAiCost(Number(e.target.value))}
            aria-valuemin={5_000}
            aria-valuemax={250_000}
            aria-valuenow={monthlyAiCost}
            aria-valuetext={formatINR(monthlyAiCost)}
            style={sliderTrackStyle(monthlyAiCost, 5_000, 250_000)}
            className="editorial-slider mt-2.5 w-full"
          />
          <div className="font-mono-tabular mt-1 flex justify-between text-[11px] text-[#78716C]">
            <span>₹5,000</span>
            <span>₹2,50,000</span>
          </div>
        </div>
      </div>

      {/* Live Calculated Output Panel */}
      <div
        aria-live="polite"
        className="mt-6 rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-[#E5E2DC] bg-white p-4">
            <p className="text-xs font-medium text-[#57534E]">
              Net monthly savings
            </p>
            <p
              className={`font-mono-tabular mt-1.5 text-2xl font-bold sm:text-[1.75rem] ${
                result.netMonthlySavings >= 0
                  ? "text-[#15803D]"
                  : "text-[#B45309]"
              }`}
            >
              {formatINR(result.netMonthlySavings)}
            </p>
          </div>

          <div className="rounded-lg border border-[#E5E2DC] bg-white p-4">
            <p className="text-xs font-medium text-[#57534E]">
              Net annual savings
            </p>
            <p
              className={`font-mono-tabular mt-1.5 text-2xl font-bold sm:text-[1.75rem] ${
                result.netAnnualSavings >= 0
                  ? "text-[#15803D]"
                  : "text-[#B45309]"
              }`}
            >
              {formatINR(result.netAnnualSavings)}
            </p>
          </div>
        </div>

        {/* Overall Operating Cost Reduction Progress Bar */}
        <div className="mt-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-[#57534E]">
              Overall operating cost reduction
            </span>
            <span className="font-mono-tabular text-sm font-bold text-[#0F5132]">
              {result.overallReductionPercent.toFixed(1)}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Overall operating cost reduction percentage"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(clampedBarPercent)}
            className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E5E2DC]"
          >
            <div
              className="h-full rounded-full bg-[#15803D] transition-all duration-300 ease-out"
              style={{ width: `${clampedBarPercent}%` }}
            />
          </div>
          <p className="mt-3 text-[11px] leading-4 text-[#57534E]">
            Illustrative estimates, not guaranteed outcomes. Excludes initial
            implementation costs, transition expenses and other potential costs.
          </p>
        </div>
      </div>

      {/* Full-Width Pill CTA Button */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#0F5132] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
      >
        <span>Discuss Your AI Transformation with LetssAI</span>
        <ArrowRight size={16} weight="bold" aria-hidden="true" />
      </button>

      <LeadCaptureDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Turn Your Savings Estimate Into a 21-Day Plan"
        subtitle="Your exact calculator numbers are pre-attached so our engineering team can audit your highest-ROI workflows immediately."
        sourcePage={sourcePage}
        summaryItems={[
          { label: "Monthly Opex", value: formatINR(monthlyOpex) },
          { label: "Net Monthly Savings", value: formatINR(result.netMonthlySavings) },
          { label: "Net Annual Savings", value: formatINR(result.netAnnualSavings) },
          {
            label: "OPEX Reduction",
            value: `${result.overallReductionPercent.toFixed(1)}%`,
          },
        ]}
        prefilledNotes={prefilledNotes}
        submitLabel="Send Scenario & Request Cost Audit"
      />
    </div>
  )
}
