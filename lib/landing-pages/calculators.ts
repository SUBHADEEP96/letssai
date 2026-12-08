export interface CostSavingsInput {
  monthlyOpex: number
  automatablePercent: number
  reductionPercent: number
  monthlyAiCost: number
}

export interface CostSavingsResult {
  automatableSpend: number
  grossMonthlySavings: number
  netMonthlySavings: number
  netAnnualSavings: number
  overallReductionPercent: number
  roiMultiple: number
}

export const DEFAULT_COST_SAVINGS_INPUT: CostSavingsInput = {
  monthlyOpex: 500_000,
  automatablePercent: 60,
  reductionPercent: 40,
  monthlyAiCost: 25_000,
}

export function calculateCostSavings(input: CostSavingsInput): CostSavingsResult {
  const opex = Math.max(0, input.monthlyOpex)
  const automatableRatio = Math.min(100, Math.max(0, input.automatablePercent)) / 100
  const reductionRatio = Math.min(100, Math.max(0, input.reductionPercent)) / 100
  const aiCost = Math.max(0, input.monthlyAiCost)

  const automatableSpend = opex * automatableRatio
  const grossMonthlySavings = automatableSpend * reductionRatio
  const netMonthlySavings = Math.round(grossMonthlySavings - aiCost)
  const netAnnualSavings = netMonthlySavings * 12
  const overallReductionPercent =
    opex > 0 ? Number(((netMonthlySavings / opex) * 100).toFixed(1)) : 0
  const roiMultiple =
    aiCost > 0 ? Number((grossMonthlySavings / aiCost).toFixed(1)) : 0

  return {
    automatableSpend: Math.round(automatableSpend),
    grossMonthlySavings: Math.round(grossMonthlySavings),
    netMonthlySavings,
    netAnnualSavings,
    overallReductionPercent,
    roiMultiple,
  }
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
})

export function formatINR(amount: number): string {
  const isNegative = amount < 0
  const formatted = inrFormatter.format(Math.abs(Math.round(amount)))
  return `${isNegative ? "-" : ""}₹${formatted}`
}

export type ReadinessPillar =
  | "data"
  | "process"
  | "integration"
  | "governance"

export interface ReadinessOption {
  label: string
  detail: string
  score: number // 0 to 12.5 per question (8 questions * 12.5 = 100)
}

export interface ReadinessQuestion {
  id: string
  pillar: ReadinessPillar
  pillarLabel: string
  prompt: string
  options: ReadinessOption[]
}

export type MaturityTier = "Siloed" | "Assisted" | "Connected" | "Agentic"

export interface ReadinessResult {
  totalScore: number
  tier: MaturityTier
  tierSummary: string
  recommendedAction: string
  pillarScores: Record<ReadinessPillar, number> // 0-100 percentage per pillar
}

export const READINESS_QUESTIONS: ReadinessQuestion[] = [
  {
    id: "q1-data-storage",
    pillar: "data",
    pillarLabel: "Data Hygiene",
    prompt: "Where do your customer inquiries, quotes, and order records live today?",
    options: [
      {
        label: "Personal WhatsApp & paper registers",
        detail: "Scattered across staff phones, notebooks, and email attachments",
        score: 2,
      },
      {
        label: "Shared spreadsheets & Tally",
        detail: "Structured locally in Excel/Google Sheets or desktop Tally",
        score: 6,
      },
      {
        label: "Cloud CRM or ERP with partial adoption",
        detail: "Zoho, HubSpot, LeadSquared, or ERP used by most teams",
        score: 9.5,
      },
      {
        label: "Unified, clean CRM/ERP source of truth",
        detail: "Consistent fields, deduped contacts, and logged communication history",
        score: 12.5,
      },
    ],
  },
  {
    id: "q2-knowledge-docs",
    pillar: "data",
    pillarLabel: "Data Hygiene",
    prompt: "How documented are your pricing, SOPs, and customer FAQ policies?",
    options: [
      {
        label: "Mostly tribal knowledge",
        detail: "Lives in the heads of founders or senior managers",
        score: 2,
      },
      {
        label: "Outdated PDFs & brochures",
        detail: "Exists in static files updated sporadically",
        score: 6,
      },
      {
        label: "Maintained internal docs / Notion / Drive",
        detail: "Clear rate cards, return/booking rules, and playbooks",
        score: 9.5,
      },
      {
        label: "Versioned knowledge base with owner sign-off",
        detail: "Regularly reviewed, structured, and ready for RAG retrieval",
        score: 12.5,
      },
    ],
  },
  {
    id: "q3-volume",
    pillar: "process",
    pillarLabel: "Process Repeatability",
    prompt: "How much of your team's weekly workload consists of repetitive inquiries, follow-ups, or data entry?",
    options: [
      {
        label: "Under 15% — highly bespoke",
        detail: "Every transaction requires bespoke human negotiation",
        score: 4,
      },
      {
        label: "15%–35% — moderate repetition",
        detail: "Routine scheduling, status updates, and reminders",
        score: 7.5,
      },
      {
        label: "35%–60% — high repeatable volume",
        detail: "Daily inbound leads, WhatsApp FAQs, invoice chasing, and CRM logging",
        score: 10.5,
      },
      {
        label: "Over 60% — clear bottleneck",
        detail: "High-volume calls, multi-channel support, and manual ERP updates",
        score: 12.5,
      },
    ],
  },
  {
    id: "q4-response-sla",
    pillar: "process",
    pillarLabel: "Process Repeatability",
    prompt: "What happens when a customer calls or messages after 7 PM or on weekends?",
    options: [
      {
        label: "Missed until the next business day",
        detail: "Leads often go cold or call a competitor first",
        score: 3,
      },
      {
        label: "Basic auto-reply message only",
        detail: "Static 'We will call you back' with no qualification or booking",
        score: 6,
      },
      {
        label: "Rotating staff check phones manually",
        detail: "Inconsistent speed and high team burnout",
        score: 9,
      },
      {
        label: "Defined SLA & structured escalation workflow",
        detail: "Clear triage rules ready for 24/7 AI capture + human handoff",
        score: 12.5,
      },
    ],
  },
  {
    id: "q5-api-access",
    pillar: "integration",
    pillarLabel: "Integration APIs",
    prompt: "Can your core software (CRM, Tally/ERP, telephony, WhatsApp) connect via APIs or webhooks?",
    options: [
      {
        label: "Unsure / closed legacy desktop software",
        detail: "No API documentation or admin access currently mapped",
        score: 2.5,
      },
      {
        label: "CSV export/import or Tally desktop only",
        detail: "Requires a lightweight connector or ODBC/XML bridge",
        score: 6.5,
      },
      {
        label: "Cloud tools with standard REST APIs",
        detail: "Zoho, HubSpot, Shopify, Razorpay, or WhatsApp Business API active",
        score: 10,
      },
      {
        label: "API-first stack with webhooks & telephony SIP",
        detail: "Ready for direct MCP/API tool-calling with real-time bi-directional sync",
        score: 12.5,
      },
    ],
  },
  {
    id: "q6-channels",
    pillar: "integration",
    pillarLabel: "Integration APIs",
    prompt: "Which customer communication channels are currently centralized on official business accounts?",
    options: [
      {
        label: "Individual staff SIMs & personal WhatsApp",
        detail: "No central visibility or audit log of customer conversations",
        score: 2,
      },
      {
        label: "Shared business email & landline only",
        detail: "WhatsApp and mobile calls are still fragmented",
        score: 6,
      },
      {
        label: "WhatsApp Business App + cloud telephony",
        detail: "Central numbers exist, ready to upgrade to API/SIP",
        score: 9.5,
      },
      {
        label: "Official WhatsApp Business API + SIP/Exotel + CRM",
        detail: "Fully programmable multi-channel routing already live",
        score: 12.5,
      },
    ],
  },
  {
    id: "q7-governance",
    pillar: "governance",
    pillarLabel: "Governance & Ownership",
    prompt: "How are data privacy, customer consent, and AI approval boundaries handled?",
    options: [
      {
        label: "No formal policy yet",
        detail: "Team experiments ad-hoc with public consumer AI tools",
        score: 2,
      },
      {
        label: "Basic confidentiality expectations",
        detail: "Informal rules, no role-based access or audit logs",
        score: 6,
      },
      {
        label: "Documented approval gates & access roles",
        detail: "Clear rules on what can be automated vs. human-approved",
        score: 9.5,
      },
      {
        label: "DPDP-ready governance & human-in-the-loop SLAs",
        detail: "Defined escalation thresholds, zero-retention LLM posture, and logs",
        score: 12.5,
      },
    ],
  },
  {
    id: "q8-sponsor",
    pillar: "governance",
    pillarLabel: "Governance & Ownership",
    prompt: "Who will own the first 90-day AI workflow rollout and measure ROI?",
    options: [
      {
        label: "No clear owner assigned",
        detail: "Exploring ideas without a dedicated process sponsor",
        score: 2.5,
      },
      {
        label: "IT vendor or part-time coordinator",
        detail: "Technical focus without direct P&L or ops authority",
        score: 6,
      },
      {
        label: "Operations Head or Founder with target KPIs",
        detail: "Clear metric like response time, bookings, or hours saved",
        score: 10,
      },
      {
        label: "Executive sponsor + ops lead + weekly KPI review",
        detail: "Dedicated budget, baseline metrics, and fast pilot sign-off",
        score: 12.5,
      },
    ],
  },
]

export function calculateReadinessScore(
  answers: Record<string, number>
): ReadinessResult {
  const pillarTotals: Record<ReadinessPillar, number> = {
    data: 0,
    process: 0,
    integration: 0,
    governance: 0,
  }

  let rawTotal = 0
  for (const q of READINESS_QUESTIONS) {
    const idx = answers[q.id] ?? 1
    const opt = q.options[idx] ?? q.options[0]
    rawTotal += opt.score
    pillarTotals[q.pillar] += opt.score
  }

  const totalScore = Math.min(100, Math.max(0, Math.round(rawTotal)))
  const pillarScores: Record<ReadinessPillar, number> = {
    data: Math.round((pillarTotals.data / 25) * 100),
    process: Math.round((pillarTotals.process / 25) * 100),
    integration: Math.round((pillarTotals.integration / 25) * 100),
    governance: Math.round((pillarTotals.governance / 25) * 100),
  }

  let tier: MaturityTier = "Siloed"
  let tierSummary =
    "Your workflows rely heavily on manual handoffs and fragmented channels. Jumping straight to complex AI agents will fail without first consolidating one high-volume workflow."
  let recommendedAction =
    "Start with a 14-day Operations Audit: centralize WhatsApp Business API + one shared CRM/Sheet pipeline, then launch a single guarded inquiry-capture agent."

  if (totalScore >= 83) {
    tier = "Agentic"
    tierSummary =
      "Your data hygiene, API stack, and governance are ready for multi-step autonomous workflows with human-in-the-loop escalation across voice, WhatsApp, CRM, and ERP."
    recommendedAction =
      "Deploy production AI voice & WhatsApp agents connected directly via API/MCP to your CRM and ERP within 21 days, targeting 30%–45% cost reduction on automatable workflows."
  } else if (totalScore >= 60) {
    tier = "Connected"
    tierSummary =
      "You already run modern business systems and measurable processes. The highest ROI now comes from wiring AI agents across existing tools without replacing your ERP or CRM."
    recommendedAction =
      "Pick your top revenue or support bottleneck (e.g., missed calls, lead qualification, or Tally/CRM reconciliation) and ship a guarded production workflow in under 3 weeks."
  } else if (totalScore >= 35) {
    tier = "Assisted"
    tierSummary =
      "Your team has foundational digital records and repeatable demand, but manual copy-pasting between WhatsApp, calls, spreadsheets, and accounting still leaks margin."
    recommendedAction =
      "Standardize SOP knowledge docs and connect one clean API bridge (WhatsApp + CRM/Tally) while rolling out a high-trust human-handoff AI assistant."
  }

  return {
    totalScore,
    tier,
    tierSummary,
    recommendedAction,
    pillarScores,
  }
}
