import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { localizedMetadata } from "@/lib/i18n-seo"
import { Link } from "@/i18n/navigation"
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr"
import { EditorialHero } from "@/components/landing/EditorialHero"
import { ExecutiveTldrCard } from "@/components/landing/ExecutiveTldrCard"
import { ReadinessAssessment } from "@/components/landing/ReadinessAssessment"
import { ComparisonTable } from "@/components/landing/ComparisonTable"
import { FaqAccordion } from "@/components/landing/FaqAccordion"
import { JsonLdSchema } from "@/components/landing/JsonLdSchema"
import { EditorialCrossLinks } from "@/components/landing/EditorialCrossLinks"
import type { FAQ } from "@/lib/site"

const PATH = "/ai-readiness-guide-2027"
const TITLE = "The 2027 Business AI Readiness Guide & Interactive Assessment | LetssAI"
const DESCRIPTION =
  "Plan your 2027 AI budget with LetssAI's 5-chapter executive guide and ungated 8-question Business AI Readiness Assessment (0–100 score, 4-pillar rubric & 90-day roadmap)."

const CHAPTERS = [
  {
    id: "chapter-1",
    num: "01",
    shortTitle: "Why 2025 Chatbots Fail in 2027",
    title: "Why 2025 Chatbots Fail in 2027 (Moving to Connected Agentic Workflows)",
    body: [
      "Between 2023 and 2025, thousands of companies embedded standalone FAQ chat widgets that could answer surface-level website questions but could not check live stock, verify a Tally credit limit, book a clinic slot, or log notes into Zoho CRM. Customers abandoned those dead-end bots within seconds because every real request still required a phone call or manual WhatsApp follow-up.",
      "In 2027, competitive advantage comes from connected agentic workflows: AI systems wired directly into telephony (SIP), WhatsApp Business API, CRM, and ERP tools via deterministic tool-calling and MCP connectors. Instead of just 'chatting,' a 2027 workflow completes the operational loop—verifying identity, checking availability, executing a schema-validated record update, and escalating edge cases to humans with full context.",
    ],
    takeaway:
      "Executive rule: Never budget for an isolated chatbot in 2027. Fund only AI workflows that read from and write back to your system of record.",
  },
  {
    id: "chapter-2",
    num: "02",
    shortTitle: "The 4-Pillar AI Readiness Rubric",
    title:
      "The 4-Pillar AI Readiness Rubric (Data Hygiene, Process Repeatability, Integration APIs, Governance)",
    body: [
      "Before writing any code, COOs and IT leaders should score their organization across four objective pillars: (1) Data Hygiene — whether pricing, SOPs, and customer histories live in maintainable records rather than staff personal phones; (2) Process Repeatability — whether at least 30% of weekly inquiries or admin updates follow repeatable rules; (3) Integration APIs — whether CRM, WhatsApp, telephony, and Tally/ERP expose APIs, webhooks, or bridges; and (4) Governance — whether clear approval thresholds and DPDP consent rules exist.",
      "Organizations scoring below 35/100 (Siloed) waste capital if they buy complex multi-agent suites prematurely. Organizations scoring 60+ (Connected or Agentic) can move straight into 21-day production sprints with predictable 19%–45% operating cost reduction.",
    ],
    takeaway:
      "Use the interactive 8-question diagnostic below to benchmark each of your 4 pillars on a 0–100 scale before locking 2027 vendor contracts.",
  },
  {
    id: "chapter-3",
    num: "03",
    shortTitle: "Build vs. Buy vs. Custom-Wire",
    title: "Build vs. Buy vs. Custom-Wire Framework",
    body: [
      "Leadership teams typically face three paths: building an internal AI engineering team from scratch (₹40L–₹90L+/year in salaries plus 6–9 months of R&D lag), buying rigid off-the-shelf SaaS bots (fast setup, but poor Indian telephony accents, weak Tally/custom-ERP support, and per-seat lock-in), or partnering to custom-wire guarded AI agents directly onto your existing stack.",
      "For mid-market enterprises (₹1 Cr to ₹500 Cr turnover), the Custom-Wire model wins on both time-to-value and total cost of ownership: you own your prompts, SOP knowledge base, and CRM/ERP data while deploying production agents in under 21 days at a fraction of internal R&D overhead.",
    ],
    takeaway:
      "Custom-wiring preserves 100% of your legacy ERP investment while delivering tailored workflows that rigid SaaS widgets cannot match.",
  },
  {
    id: "chapter-4",
    num: "04",
    shortTitle: "90-Day Phased Rollout Roadmap",
    title: "90-Day Phased Rollout Roadmap",
    body: [
      "Days 1–21 (Pilot & Proof): Select one high-volume, high-leakage bottleneck—such as after-hours lead calling, WhatsApp appointment booking, or dealer order entry. Map edge cases, connect read/write APIs with human approval gates, and verify SLA improvements against a 30-day historical baseline.",
      "Days 22–60 (Operational Hardening): Expand guardrails from live transcripts, automate bi-directional CRM/Tally reporting, and train front-line supervisors to review escalated edge cases in under 10 minutes a day. Days 61–90 (Horizontal Scale): Clone the proven orchestration backbone into your second and third departments—connecting sales, customer support, and finance receivables into one unified intelligence layer.",
    ],
    takeaway:
      "Measure Day-21 pilot payback in hours reclaimed and leads converted—never in vanity 'number of AI chats.'",
  },
  {
    id: "chapter-5",
    num: "05",
    shortTitle: "2027 Budget Allocation & ROI Benchmarks",
    title: "2027 Budget Allocation & ROI Benchmarks",
    body: [
      "High-performing mid-market teams allocate 2027 AI transformation budgets on a disciplined 20 / 50 / 30 split: 20% for data hygiene and SOP structuring, 50% for custom agent wiring and API/SIP integration, and 30% for ongoing LLM/telephony usage, guardrail monitoring, and quarterly workflow optimization.",
      "Across LetssAI benchmarks, businesses spending ₹5,00,000/month in operating expenses with 60% automatable process share typically target ₹95,000/month (₹11,40,000/year) in net operating savings—representing a 19.0% overall OPEX reduction after accounting for monthly AI running costs.",
    ],
    takeaway:
      "Pair your Readiness Score below with LetssAI's INR Cost Savings Calculator to present a board-ready 2027 investment memo.",
  },
]

const GUIDE_FAQS: FAQ[] = [
  {
    question:
      "How do I measure if my business is actually ready for AI automation in 2027?",
    answer:
      "Evaluate four measurable pillars: Data Hygiene (where customer and SOP records live), Process Repeatability (percentage of weekly repetitive inquiries or data entry), Integration APIs (whether your CRM, Tally/ERP, WhatsApp, and phone lines connect programmatically), and Governance (clear approval rules and an executive sponsor). Scoring 60+ on our 8-question assessment indicates immediate pilot readiness.",
  },
  {
    question:
      "What is a good Business AI Readiness Score out of 100 before starting a pilot?",
    answer:
      "A score of 60 to 82 ('Connected' tier) means your business can deploy a production AI agent directly onto existing CRM, WhatsApp, and telephony tools within 21 days. Scores between 35 and 59 ('Assisted' tier) succeed best by pairing SOP cleanup with one guarded intake workflow, while scores under 35 ('Siloed') should start with a 14-day channel centralization sprint.",
  },
  {
    question:
      "Why do standalone website chatbots underperform compared to agentic workflows in 2027?",
    answer:
      "Standalone chatbots cannot check inventory, verify Tally ledgers, book live calendar slots, or update CRM deal stages—forcing customers to repeat themselves to human staff. Connected agentic workflows use schema-validated API and MCP tool calls to resolve end-to-end tasks automatically while handing complex exceptions to humans with full context.",
  },
  {
    question:
      "How much budget should an Indian SME or mid-market company allocate to AI in 2027?",
    answer:
      "Rather than committing a large upfront multi-quarter IT budget, most Indian mid-market companies fund a single 21-day pilot workflow first, with ongoing monthly AI running costs typically ranging from ₹15,000 to ₹75,000 depending on call and message volume. Verified net savings from workflow one then self-fund workflows two and three.",
  },
  {
    question:
      "Is the 8-question Business AI Readiness Assessment completely free and ungated?",
    answer:
      "Yes. You can answer all 8 questions right on this page and immediately view your live 0–100 Readiness Score, maturity tier (Siloed, Assisted, Connected, or Agentic), 4-pillar breakdown, and 90-day priority recommendation with zero email gate required. Requesting the customized 2027 PDF Execution Checklist is strictly optional.",
  },
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  return localizedMetadata(
    locale,
    TITLE,
    DESCRIPTION,
    PATH,
    "/media/landing-pages/ai-readiness-guide-2027.png"
  )
}

export default async function AiReadinessGuide2027Page({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <article className="bg-[#FAF9F6] text-[#141413]">
      <JsonLdSchema
        config={{
          path: PATH,
          serviceName: "2027 Business AI Readiness Assessment & Advisory",
          serviceDescription: DESCRIPTION,
          areaServed: ["India", "Worldwide"],
          faqs: GUIDE_FAQS,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "2027 AI Readiness Guide", path: PATH },
          ],
          articleHeadline:
            "The 2027 Business AI Readiness Guide & Interactive Assessment",
          webAppTool: {
            name: "LetssAI 2027 Business AI Readiness Assessment",
            description:
              "Interactive 8-question diagnostic calculating a 0–100 AI Readiness Score across Data Hygiene, Process Repeatability, Integration APIs, and Governance.",
          },
        }}
      />

      {/* 1. BLUF Hero Section */}
      <EditorialHero
        eyebrow="2027 Executive Field Guide · Ungated Research"
        locationTag="5 CHAPTERS · 4-PILLAR RUBRIC · 8-QUESTION DIAGNOSTIC"
        title="The 2027 Business AI Readiness Guide & Interactive Assessment"
        blufParagraph="Planning your 2027 AI budget requires moving past isolated chatbots to connected agentic workflows integrated with CRM, WhatsApp, Voice AI, and ERP. This ungated executive guide from LetssAI breaks down the 4-Pillar Readiness Rubric, Build vs. Custom-Wire economics, a 90-day rollout roadmap, and a live 0–100 diagnostic assessment."
        secondaryCtaLabel="Take the 8-Question Assessment"
        secondaryCtaHref="#readiness-assessment"
        metricsBar={[
          { value: "0–100", label: "Live readiness score" },
          { value: "4 Pillars", label: "Objective COO rubric" },
          { value: "90-Day", label: "Phased rollout plan" },
        ]}
        photo={{
          src: "/media/landing-pages/ai-readiness-guide-2027.png",
          alt: "Founder and COO reviewing the 2027 Business AI Readiness 4-pillar rubric and 90-day implementation roadmap",
          caption:
            "Executive field guide for Founders, COOs, and IT leaders budgeting connected AI workflows for 2027.",
        }}
        interactiveWidget={
          <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
              <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#B45309] uppercase">
                2027 Maturity Benchmarks
              </span>
              <Link
                href="/tools/ai-readiness-assessment"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132] hover:underline"
              >
                Open Standalone Tool
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                {
                  tier: "Siloed",
                  range: "0–34",
                  note: "Personal WhatsApp & manual sheets; centralize first.",
                },
                {
                  tier: "Assisted",
                  range: "35–59",
                  note: "Digital records exist; launch guarded intake + SOPs.",
                },
                {
                  tier: "Connected",
                  range: "60–82",
                  note: "API stack ready; deploy 21-day high-ROI workflow.",
                },
                {
                  tier: "Agentic",
                  range: "83–100",
                  note: "Multi-channel Voice + WhatsApp + ERP autonomy.",
                },
              ].map((t) => (
                <div
                  key={t.tier}
                  className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-3.5"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-[#141413]">
                      {t.tier}
                    </span>
                    <span className="font-mono-tabular text-xs font-semibold text-[#0F5132]">
                      {t.range}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-[#57534E]">
                    {t.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* 2. Executive TL;DR Summary Card */}
      <ExecutiveTldrCard
        heading="Key Takeaways for 2027 AI Budget Planning"
        summary="Four operational principles separating profitable AI workflow deployments from abandoned pilot projects."
        bullets={[
          {
            metric: "Connected Agents > Standalone Bots",
            detail:
              "2027 ROI comes from AI reading/writing Zoho, HubSpot, TallyPrime, and calendars—not passive website FAQ widgets.",
          },
          {
            metric: "Score 60+ Before Scaling Multi-Agent Ops",
            detail:
              "Benchmark Data Hygiene, Process Repeatability, API Access, and Governance before selecting vendor scope.",
          },
          {
            metric: "Custom-Wire Beats Build or Rigid SaaS",
            detail:
              "Go live in < 21 days with zero ERP replacement and full ownership of your SOPs and customer data.",
          },
          {
            metric: "19%–45% Target Process Savings",
            detail:
              "Self-fund Phase 2 and Phase 3 expansion using verified Day-21 cost and conversion gains from Workflow 1.",
          },
        ]}
      />

      {/* Long-Form Ungated 5-Chapter Guide with Sticky Left-Hand TOC Rail */}
      <section
        aria-label="5-Chapter 2027 Business AI Readiness Guide"
        className="border-b border-[#E5E2DC] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Sticky Left-Hand Table of Contents Rail */}
            <aside className="lg:col-span-4">
              <nav
                aria-label="Guide chapters table of contents"
                className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-5 lg:sticky lg:top-24"
              >
                <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                  Table of Contents
                </p>
                <ol className="mt-4 space-y-2.5 border-l border-[#E5E2DC] pl-4">
                  {CHAPTERS.map((ch) => (
                    <li key={ch.id}>
                      <a
                        href={`#${ch.id}`}
                        className="group flex items-baseline gap-2.5 text-sm text-[#57534E] transition-colors hover:text-[#0F5132]"
                      >
                        <span className="font-mono-tabular text-xs font-semibold text-[#B45309]">
                          {ch.num}
                        </span>
                        <span className="font-medium group-hover:underline">
                          {ch.shortTitle}
                        </span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#readiness-assessment"
                      className="flex items-baseline gap-2.5 text-sm font-semibold text-[#0F5132] hover:underline"
                    >
                      <span className="font-mono-tabular text-xs">06</span>
                      <span>Interactive 8-Question Diagnostic</span>
                    </a>
                  </li>
                </ol>

                <div className="mt-6 border-t border-[#E5E2DC] pt-4">
                  <p className="text-xs leading-5 text-[#57534E]">
                    Modeling 2027 OPEX impact?
                  </p>
                  <Link
                    href="/tools/ai-cost-savings-calculator"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132] hover:underline"
                  >
                    Open INR Cost Savings Calculator
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </nav>
            </aside>

            {/* Right 8 Columns: Full Ungated Editorial Chapters */}
            <div className="space-y-12 lg:col-span-8">
              {CHAPTERS.map((ch) => (
                <section
                  key={ch.id}
                  id={ch.id}
                  className="scroll-mt-24 border-b border-[#E5E2DC] pb-10 last:border-b-0 last:pb-0"
                >
                  <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                    Chapter {ch.num}
                  </p>
                  <h2 className="font-editorial mt-2 text-2xl leading-snug text-[#141413] sm:text-3xl">
                    {ch.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-8 text-[#57534E]">
                    {ch.body.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  <div className="mt-5 rounded-xl border-l-4 border-[#0F5132] bg-[#FAF9F6] px-5 py-4 text-sm leading-6 text-[#141413]">
                    {ch.takeaway}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive 8-Question Business AI Readiness Assessment */}
      <section
        aria-label="Interactive Business AI Readiness Assessment"
        className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ReadinessAssessment sourcePage={PATH} />
        </div>
      </section>

      {/* 4. Structured HTML Comparison Table */}
      <ComparisonTable
        heading="2025 Standalone Bots vs. 2027 Connected Agentic Workflows"
        description="Operational benchmark illustrating why connected, guardrail-enforced AI agents outperform legacy manual desks and isolated chatbots."
      />

      {/* 5. People Also Ask FAQ Accordion */}
      <FaqAccordion
        heading="People Also Ask About 2027 AI Readiness & Budgeting"
        faqs={GUIDE_FAQS}
      />

      <EditorialCrossLinks currentPath={PATH} />
    </article>
  )
}
