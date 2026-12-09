export interface ComparisonRow {
  dimension: string
  legacy: string
  agentic: string
  delta: string
}

export const DEFAULT_COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Customer & Lead Response Time",
    legacy: "15 minutes to 6+ hours during peak shifts; missed leads after 7 PM",
    agentic:
      "Under 3 seconds across WhatsApp, voice calls, embedded website/web app AI, and email",
    delta: "98% faster SLA",
  },
  {
    dimension: "Cost per Handled Transaction",
    legacy: "₹45–₹160 per qualified call, booking, or ticket including rework",
    agentic: "₹4–₹18 per automated resolution with deterministic CRM/ERP sync",
    delta: "19%–45% net OPEX cut",
  },
  {
    dimension: "Data Entry & Reconciliation Error Rate",
    legacy: "6%–14% manual copy-paste errors across WhatsApp, Excel, CRM, and Tally",
    agentic: "< 0.5% via schema-validated API/MCP writes and approval guardrails",
    delta: "Audit-ready accuracy",
  },
  {
    dimension: "After-Hours & Weekend Coverage",
    legacy: "Zero live pickup after business hours or high overtime staffing cost",
    agentic: "24/7 multilingual voice & chat intake with priority human escalation",
    delta: "365-day capture",
  },
  {
    dimension: "Legacy ERP & CRM Disruption",
    legacy: "Heavy multi-quarter software migrations and staff retraining friction",
    agentic: "Zero legacy replacement — connects over existing APIs, webhooks & SIP",
    delta: "< 21 days go-live",
  },
]

export function ComparisonTable({
  eyebrow = "Operational Benchmark",
  heading = "Legacy Manual Operations vs. LetssAI Agentic Workflows",
  description = "Measured operational differences when repetitive customer conversations, follow-ups, and system updates shift from manual handoffs to guarded AI agents.",
  rows = DEFAULT_COMPARISON_ROWS,
}: {
  eyebrow?: string
  heading?: string
  description?: string
  rows?: ComparisonRow[]
}) {
  return (
    <section
      aria-labelledby="comparison-table-heading"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
            {eyebrow}
          </p>
          <h2
            id="comparison-table-heading"
            className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-[#57534E]">
            {description}
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl border border-[#E5E2DC] bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5E2DC] bg-[#F5F3EE]">
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold tracking-[0.08em] text-[#57534E] uppercase"
                >
                  Operational Metric
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold tracking-[0.08em] text-[#57534E] uppercase"
                >
                  Legacy Manual Operations
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold tracking-[0.08em] text-[#0F5132] uppercase"
                >
                  LetssAI Agentic Workflows
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold tracking-[0.08em] text-[#B45309] uppercase"
                >
                  Measured Impact
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E2DC] text-sm">
              {rows.map((row) => (
                <tr
                  key={row.dimension}
                  className="transition-colors hover:bg-[#FAF9F6]"
                >
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-semibold text-[#141413]"
                  >
                    {row.dimension}
                  </th>
                  <td className="px-5 py-4 align-top leading-6 text-[#57534E]">
                    {row.legacy}
                  </td>
                  <td className="px-5 py-4 align-top leading-6 font-medium text-[#141413]">
                    {row.agentic}
                  </td>
                  <td className="font-mono-tabular px-5 py-4 align-top text-xs font-semibold whitespace-nowrap text-[#0F5132]">
                    <span className="inline-flex rounded-full border border-[#0F5132]/20 bg-[#ECFDF5] px-2.5 py-1">
                      {row.delta}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
