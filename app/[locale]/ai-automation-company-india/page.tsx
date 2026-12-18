import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { localizedMetadata } from "@/lib/i18n-seo"
import { EditorialHero } from "@/components/landing/EditorialHero"
import { ExecutiveTldrCard } from "@/components/landing/ExecutiveTldrCard"
import { StackIntegrationMatrix } from "@/components/landing/StackIntegrationMatrix"
import { CostSavingsCalculator } from "@/components/landing/CostSavingsCalculator"
import { ComparisonTable } from "@/components/landing/ComparisonTable"
import { FaqAccordion } from "@/components/landing/FaqAccordion"
import { JsonLdSchema } from "@/components/landing/JsonLdSchema"
import { Link } from "@/i18n/navigation"
import { EditorialCrossLinks } from "@/components/landing/EditorialCrossLinks"
import { ALL_INDIA_REGIONAL_DIRECTORY } from "@/lib/landing-pages/regional-hubs"
import { ArrowRight, ShieldCheck, LockKey, Database } from "@phosphor-icons/react/dist/ssr"
import type { FAQ } from "@/lib/site"

const PATH = "/ai-automation-company-india"
const TITLE = "AI Automation & Transformation Company in India | LetssAI"
const DESCRIPTION =
  "LetssAI helps Indian mid-market and enterprise teams deploy custom AI agents, Voice AI, and WhatsApp automations connected to TallyPrime, Zoho, HubSpot, Razorpay & Exotel."

const PAN_INDIA_BENCHMARKS = [
  {
    segment: "Indian D2C & Omnichannel Retail",
    cities: "Mumbai · Bengaluru · Delhi NCR",
    metric: "-31% COD RTO & 68% auto-resolved tickets",
    detail:
      "Voice AI verifies high-risk cash-on-delivery orders before dispatch while WhatsApp agents handle Shopify/Shiprocket tracking and abandoned-cart UPI recovery.",
  },
  {
    segment: "B2B SaaS & Inside Sales Teams",
    cities: "Bengaluru · Pune · Hyderabad",
    metric: "3.4x speed-to-lead · 100% CRM hygiene",
    detail:
      "AI qualifies inbound demo requests in under 20 seconds, schedules discovery calls onto rep calendars, and writes structured call notes directly into HubSpot or Zoho CRM.",
  },
  {
    segment: "Multi-City Healthcare & Diagnostic Chains",
    cities: "Chennai · Kolkata · Ahmedabad · NCR",
    metric: "46% lower front-desk call load",
    detail:
      "Multilingual Voice AI handles appointment scheduling, test-prep reminders, and post-visit feedback across regional Indian languages with strict clinical escalation guardrails.",
  },
]

const INDIA_FAQS: FAQ[] = [
  {
    question:
      "What makes LetssAI different from generic AI agencies or no-code Zapier freelancers in India?",
    answer:
      "LetssAI engineers production-grade AI agents with deterministic guardrails, native Indian telephony (Exotel/Ozonetel SIP), TallyPrime XML/ODBC bridges, and official WhatsApp Business API integration. Rather than fragile no-code scripts, we deliver schema-validated workflows with role-based access, DPDP-ready data controls, and clear human escalation paths in under 21 days.",
  },
  {
    question:
      "Can LetssAI integrate with TallyPrime, Zoho CRM, LeadSquared, Razorpay, and Shopify India simultaneously?",
    answer:
      "Yes. LetssAI specializes in wiring the exact software stack Indian mid-market companies already run. A single workflow can capture a lead on WhatsApp or Exotel Voice AI, check inventory or ledger balance in TallyPrime, generate a Razorpay payment link, and update Zoho CRM or LeadSquared in real time with zero manual re-entry.",
  },
  {
    question:
      "How does LetssAI handle India's Digital Personal Data Protection (DPDP) Act and enterprise security?",
    answer:
      "Every LetssAI deployment enforces DPDP-aligned data governance: explicit customer consent stamping, field-level PII redaction before LLM inference, zero-data-retention model API configurations (your business data is never used to train foundation models), role-based access control (RBAC), and immutable audit logs stored in your preferred Indian cloud region.",
  },
  {
    question:
      "Which Indian cities and time zones does LetssAI support for enterprise rollouts?",
    answer:
      "LetssAI delivers across Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai, Ahmedabad, and Kolkata. Our Kolkata engineering hub runs hybrid remote + on-site engagements nationwide, supporting IST business hours plus 24/7 automated monitoring and alerting for live production Voice AI and WhatsApp agents.",
  },
  {
    question:
      "Do we need to replace our existing CRM, ERP, or cloud telephony provider to work with LetssAI?",
    answer:
      "No. Our core architecture principle is zero legacy disruption. LetssAI layers custom AI agents onto your existing CRMs (Zoho, HubSpot, LeadSquared, Salesforce), accounting/ERP systems (TallyPrime, SAP, custom SQL), and SIP telephony providers so your team gains immediate leverage without a risky multi-quarter software migration.",
  },
  {
    question:
      "How do Indian CFOs and CTOs pilot LetssAI before committing to a company-wide transformation?",
    answer:
      "We start with a single, measurable 21-day pilot targeting your highest-leakage process—such as inbound lead response, COD order verification, or tier-1 WhatsApp support. Baseline metrics are agreed upfront so your leadership verifies hard cost and conversion ROI before expanding to a second workflow.",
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
    "/media/landing-pages/ai-automation-company-india.png"
  )
}

export default async function IndiaLandingPage({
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
          serviceName: "AI Automation & Transformation Company in India",
          serviceDescription: DESCRIPTION,
          areaServed: [
            "India",
            "Bengaluru",
            "Mumbai",
            "Delhi NCR",
            "Hyderabad",
            "Pune",
            "Chennai",
            "Ahmedabad",
            "Kolkata",
          ],
          faqs: INDIA_FAQS,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "AI Automation Company India", path: PATH },
          ],
        }}
      />

      {/* 1. BLUF Hero Section */}
      <EditorialHero
        eyebrow="National Enterprise Practice · Pan-India Delivery"
        locationTag="BENGALURU · MUMBAI · DELHI NCR · HYDERABAD · PUNE · CHENNAI · KOLKATA"
        title="AI Automation & Transformation Company in India"
        blufParagraph="LetssAI is an Indian AI automation and transformation company engineering custom AI agents, multilingual Voice AI, and WhatsApp Business workflows integrated with TallyPrime, Zoho CRM, HubSpot, LeadSquared, Razorpay, Shopify India, and Exotel. Mid-market teams across India cut operating costs by 19%–45% with DPDP-ready governance and < 21-day deployment."
        secondaryCtaLabel="Explore Indian Tool Connectors"
        secondaryCtaHref="#live-demo"
        metricsBar={[
          { value: "8+ Core", label: "Indian stack bridges" },
          { value: "DPDP", label: "Zero-retention posture" },
          { value: "< 21 Days", label: "Pilot-to-production" },
        ]}
        photo={{
          src: "/media/landing-pages/ai-automation-company-india.png",
          alt: "Indian enterprise founders and CTO reviewing live AI agent workflows integrated across TallyPrime, Zoho CRM, and WhatsApp Business API",
          caption:
            "Pan-India production deployments connecting WhatsApp, SIP Voice AI, CRM, and ERP stacks with zero data retention.",
        }}
        interactiveWidget={<StackIntegrationMatrix />}
      />

      {/* 2. Executive TL;DR Summary Card */}
      <ExecutiveTldrCard
        heading="Built for the Real Indian Enterprise Software Stack"
        summary="Engineered for founders, COOs, and CTOs scaling high-volume sales, support, and finance workflows across India without rip-and-replace risk."
        bullets={[
          {
            metric: "19%–45% net operating cost reduction",
            detail:
              "Reclaim manual capacity across tier-1 support, COD call verification, lead qualification, and Tally/CRM reconciliation.",
          },
          {
            metric: "< 21 days production deployment",
            detail:
              "Fixed-scope first workflow with clear SLA benchmarks so leadership proves ROI before multi-department rollout.",
          },
          {
            metric: "Zero legacy ERP replacement",
            detail:
              "Native connectors for TallyPrime, Zoho, HubSpot, LeadSquared, Razorpay, Shopify India, and Exotel/Ozonetel SIP.",
          },
          {
            metric: "DPDP Act & RBAC compliant by design",
            detail:
              "Zero-data-retention LLM APIs, consent logs, PII masking, and deterministic human handoff on every sensitive action.",
          },
        ]}
      />

      {/* Pan-India Deployment Benchmarks */}
      <section
        aria-labelledby="pan-india-benchmarks-heading"
        className="border-b border-[#E5E2DC] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Pan-India Deployment Benchmarks
            </p>
            <h2
              id="pan-india-benchmarks-heading"
              className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
            >
              Anonymized Production Outcomes Across Indian Industries
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PAN_INDIA_BENCHMARKS.map((item) => (
              <div
                key={item.segment}
                className="flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-6"
              >
                <div>
                  <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#57534E] uppercase">
                    {item.cities}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[#141413]">
                    {item.segment}
                  </h3>
                  <p className="font-mono-tabular mt-3 inline-flex rounded-lg border border-[#0F5132]/20 bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#0F5132]">
                    {item.metric}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#57534E]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Compliance & Data Residency Block */}
          <div className="mt-10 rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6] p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#0F5132] uppercase">
                  Compliance & Data Residency
                </p>
                <h3 className="font-editorial mt-2 text-2xl text-[#141413]">
                  DPDP Act Readiness & Enterprise Guardrails
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#57534E]">
                  Designed for Indian CISOs, legal teams, and regulated sectors
                  requiring verifiable control over customer PII and financial
                  records.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
                <div className="rounded-xl border border-[#E5E2DC] bg-white p-4">
                  <ShieldCheck
                    size={20}
                    weight="fill"
                    className="text-[#0F5132]"
                    aria-hidden="true"
                  />
                  <h4 className="mt-2.5 text-sm font-semibold text-[#141413]">
                    DPDP Act Aligned
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-[#57534E]">
                    Purpose-limited data capture, timestamped WhatsApp/voice
                    consent records, and right-to-erasure workflows.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5E2DC] bg-white p-4">
                  <LockKey
                    size={20}
                    weight="fill"
                    className="text-[#0F5132]"
                    aria-hidden="true"
                  />
                  <h4 className="mt-2.5 text-sm font-semibold text-[#141413]">
                    Role-Based Access (RBAC)
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-[#57534E]">
                    Scoped API credentials ensure agents only read/write
                    explicitly authorized CRM/ERP tables with approval gates.
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5E2DC] bg-white p-4">
                  <Database
                    size={20}
                    weight="fill"
                    className="text-[#0F5132]"
                    aria-hidden="true"
                  />
                  <h4 className="mt-2.5 text-sm font-semibold text-[#141413]">
                    Zero-Data-Retention LLMs
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-[#57534E]">
                    Enterprise inference agreements guarantee prompts and client
                    ledgers are never retained or used for external training.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Embedded Interactive ROI Calculator */}
      <section
        aria-labelledby="india-roi-heading"
        className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                Executive Business Case
              </p>
              <h2
                id="india-roi-heading"
                className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
              >
                Quantify Your Net Annual INR Savings Across Operations
              </h2>
              <p className="mt-4 text-base leading-7 text-[#57534E]">
                Test realistic cost-reduction assumptions across support,
                presales calling, and ERP back-office workloads before requesting
                a technical architecture proposal.
              </p>
            </div>
            <div className="lg:col-span-7">
              <CostSavingsCalculator sourcePage={PATH} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Structured HTML Comparison Table */}
      <ComparisonTable />

      {/* 5. People Also Ask FAQ Accordion */}
      <FaqAccordion
        heading="People Also Ask About Enterprise AI Automation in India"
        faqs={INDIA_FAQS}
      />

      {/* 6. Pan-India City & State AI Hubs Directory */}
      <section
        aria-labelledby="india-regional-hubs-heading"
        className="border-t border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Dedicated Regional AI Practices
            </p>
            <h2
              id="india-regional-hubs-heading"
              className="font-editorial mt-2 text-3xl leading-tight text-[#141413] sm:text-4xl"
            >
              Explore LetssAI City &amp; State AI Automation Hubs Across India
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#57534E]">
              Dedicated regional landing pages tailored to local business corridors,
              native languages, TallyPrime/CRM stacks, and industry workflows.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_INDIA_REGIONAL_DIRECTORY.map((hub) => (
              <Link
                key={hub.path}
                href={hub.path}
                className="group flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-white p-5 transition-colors hover:border-[#0F5132]"
              >
                <div>
                  <span className="font-mono-tabular text-[10px] font-semibold tracking-[0.12em] text-[#78716C] uppercase">
                    {hub.region}
                  </span>
                  <h3 className="mt-1.5 text-base font-semibold text-[#141413] group-hover:text-[#0F5132]">
                    AI Automation &amp; Transformation in {hub.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                    {hub.focus}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132]">
                  Explore {hub.name} hub
                  <ArrowRight size={12} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EditorialCrossLinks currentPath={PATH} />
    </article>
  )
}
