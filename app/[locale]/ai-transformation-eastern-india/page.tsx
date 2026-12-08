import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { localizedMetadata } from "@/lib/i18n-seo"
import { Link } from "@/i18n/navigation"
import { ArrowRight, MapPin } from "@phosphor-icons/react/dist/ssr"
import { EditorialHero } from "@/components/landing/EditorialHero"
import { ExecutiveTldrCard } from "@/components/landing/ExecutiveTldrCard"
import { EasternIndiaMap } from "@/components/landing/EasternIndiaMap"
import { CostSavingsCalculator } from "@/components/landing/CostSavingsCalculator"
import { ComparisonTable } from "@/components/landing/ComparisonTable"
import { FaqAccordion } from "@/components/landing/FaqAccordion"
import { JsonLdSchema } from "@/components/landing/JsonLdSchema"
import { EditorialCrossLinks } from "@/components/landing/EditorialCrossLinks"
import type { FAQ } from "@/lib/site"

const PATH = "/ai-transformation-eastern-india"
const TITLE = "AI Transformation Company in Eastern India | LetssAI"
const DESCRIPTION =
  "LetssAI is Eastern India's AI transformation hub across West Bengal, Odisha, Assam, Jharkhand, and Bihar—combining on-ground Kolkata engineers with Tally, WhatsApp & Voice AI."

const EASTERN_FAQS: FAQ[] = [
  {
    question:
      "Which company leads AI transformation across West Bengal, Odisha, Assam, Jharkhand, and Bihar?",
    answer:
      "LetssAI serves as the regional AI transformation partner for Eastern India from its Salt Lake Sector V, Kolkata engineering hub. Our engineers deploy custom AI agents, multilingual Voice AI, and TallyPrime/CRM workflow automations across Kolkata, Durgapur, Bhubaneswar, Rourkela, Guwahati, Dibrugarh, Jamshedpur, Ranchi, and Patna with hybrid on-site and remote delivery.",
  },
  {
    question:
      "Why does on-ground engineering presence matter for AI adoption in Eastern India?",
    answer:
      "Most regional manufacturing, tea, mining, healthcare, and distribution businesses rely on nuanced floor-level workflows, WhatsApp dealer networks, and desktop Tally setups that remote-only metropolitan agencies misunderstand. LetssAI engineers travel directly from Kolkata to your plant, hospital, or regional office to map exact SOPs face-to-face before writing a line of code.",
  },
  {
    question:
      "What AI workflows deliver the fastest ROI for Assam tea estates, Odisha/Jharkhand industrial vendors, and Bihar MSMEs?",
    answer:
      "The three fastest-payback workflows across Eastern India are: (1) WhatsApp & Voice dealer order capture directly into TallyPrime, (2) automated vendor RFQ/PO tracking and invoice reconciliation for steel and mining ancillaries, and (3) Bengali, Hindi, Odia, and Assamese-context patient or admission scheduling with instant CRM syncing.",
  },
  {
    question:
      "Can LetssAI automate workflows if our branch offices in Durgapur, Rourkela, or Dibrugarh have intermittent internet?",
    answer:
      "Yes. Our cloud orchestration queues every Tally/ERP write with idempotent retry logic, and WhatsApp Business API + SIP voice agents run on resilient high-availability Indian cloud nodes. Even if a local desktop accounting server goes offline temporarily, captured dealer orders and customer bookings sync cleanly once connectivity resumes.",
  },
  {
    question:
      "How long does a regional AI transformation pilot take from initial site visit to go-live?",
    answer:
      "Our hybrid delivery sprint takes 14 to 21 days for the first workflow: a 1–2 day on-site or virtual discovery workshop to map your team's current WhatsApp, phone, and ERP steps, followed by 2 weeks of custom agent engineering, guardrail testing, and supervised launch with your local staff.",
  },
  {
    question:
      "Does LetssAI train our local Eastern India staff to operate and supervise the AI workflows?",
    answer:
      "Yes. Every deployment includes hands-on staff training in English, Hindi, or Bengali so receptionists, sales coordinators, and accounts teams understand how to review escalations, approve Tally draft vouchers, and read daily KPI dashboards without needing an internal AI engineering team.",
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
    "/media/landing-pages/ai-transformation-eastern-india.png"
  )
}

export default async function EasternIndiaLandingPage({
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
          serviceName: "AI Transformation Company in Eastern India",
          serviceDescription: DESCRIPTION,
          areaServed: [
            "West Bengal",
            "Odisha",
            "Assam",
            "Jharkhand",
            "Bihar",
            "Kolkata",
            "Durgapur",
            "Bhubaneswar",
            "Rourkela",
            "Guwahati",
            "Dibrugarh",
            "Jamshedpur",
            "Ranchi",
            "Patna",
          ],
          faqs: EASTERN_FAQS,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "AI Transformation Eastern India", path: PATH },
          ],
          includeLocalBusiness: "eastern-india",
        }}
      />

      {/* 1. BLUF Hero Section */}
      <EditorialHero
        eyebrow="Eastern India Industrial & Commercial Hub"
        locationTag="WEST BENGAL · ODISHA · ASSAM · JHARKHAND · BIHAR"
        title="AI Transformation Company in Eastern India"
        blufParagraph="LetssAI is Eastern India's dedicated AI transformation partner serving West Bengal, Odisha, Assam, Jharkhand, and Bihar from our Kolkata engineering hub. We combine on-site process mapping with custom Voice AI, WhatsApp Business agents, and TallyPrime/CRM integrations so regional enterprises reduce manual operating costs by 19%–45% in under 21 days."
        secondaryCtaLabel="Explore Regional Corridor Map"
        secondaryCtaHref="#live-demo"
        metricsBar={[
          { value: "5 States", label: "Active Eastern corridor" },
          { value: "On-Site", label: "Kolkata HQ field engineers" },
          { value: "< 21 Days", label: "First workflow live" },
        ]}
        photo={{
          src: "/media/landing-pages/ai-transformation-eastern-india.png",
          alt: "LetssAI solutions architects mapping industrial supply chain and distribution AI workflows on-site with an Eastern India operations director",
          caption:
            "Hybrid on-ground & remote AI transformation across Kolkata, Durgapur, Bhubaneswar, Guwahati, Jamshedpur, and Patna.",
        }}
        interactiveWidget={<EasternIndiaMap />}
      />

      {/* 2. Executive TL;DR Summary Card */}
      <ExecutiveTldrCard
        heading="Solving Eastern India’s Trust & Implementation Gap in Enterprise AI"
        summary="World-class AI engineering anchored in Kolkata—built for the tea, steel, mining, healthcare, education, and MSME distribution backbone of Eastern India."
        bullets={[
          {
            metric: "On-Ground + Remote Hybrid Delivery",
            detail:
              "Kolkata engineers travel on-site within hours to Bhubaneswar, Guwahati, Jamshedpur, Ranchi, Durgapur, and Patna for real process mapping.",
          },
          {
            metric: "19%–45% net operating cost reduction",
            detail:
              "Automate dealer WhatsApp orders, vendor RFQ tracking, multilingual calling, and TallyPrime ledger reconciliation.",
          },
          {
            metric: "< 21 days production deployment",
            detail:
              "Launch one high-trust pilot workflow with local staff training before scaling across plants, branches, or distributor zones.",
          },
          {
            metric: "Zero legacy ERP replacement",
            detail:
              "Works directly with desktop TallyPrime, Zoho CRM, SAP exports, Google Sheets, and regional SIP telephony.",
          },
        ]}
      />

      {/* On-Ground + Remote Hybrid Delivery Banner */}
      <section
        aria-labelledby="hybrid-delivery-heading"
        className="border-b border-[#E5E2DC] bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#0F5132]/25 bg-[#FAF9F6] p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono-tabular inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                  <MapPin size={14} weight="fill" aria-hidden="true" />
                  On-Ground + Remote Hybrid Delivery Advantage
                </p>
                <h2
                  id="hybrid-delivery-heading"
                  className="font-editorial mt-2.5 text-3xl leading-tight text-[#141413] sm:text-4xl"
                >
                  Kolkata Engineers Who Actually Visit Your Floor, Clinic, or
                  Regional Office
                </h2>
                <p className="mt-3.5 text-base leading-7 text-[#57534E]">
                  Remote agencies in distant metros fail in Eastern India because
                  they never see how orders arrive on WhatsApp voice notes, how
                  weighbridge slips reach Tally, or how front desks switch
                  between Bengali, Hindi, and English. Our Salt Lake Sector V
                  engineers sit with your team on-site during discovery, then
                  manage continuous remote engineering and 24/7 monitoring.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Link
                  href="/ai-discovery"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F5132] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] lg:w-auto"
                >
                  <span>Schedule On-Site / Virtual Audit</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </Link>
                <p className="font-mono-tabular text-xs text-[#57534E]">
                  1–4 hr reach across WB · OD · AS · JH · BR
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Embedded Interactive ROI Calculator */}
      <section
        aria-labelledby="eastern-roi-heading"
        className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                Regional ROI Calculator
              </p>
              <h2
                id="eastern-roi-heading"
                className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
              >
                Estimate Annual Operating Savings Across Your Eastern India
                Branches
              </h2>
              <p className="mt-4 text-base leading-7 text-[#57534E]">
                Plug in your combined monthly back-office, calling, and support
                expenses to see realistic net savings before scheduling a site
                mapping visit.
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
        heading="People Also Ask About AI Transformation in Eastern India"
        faqs={EASTERN_FAQS}
      />

      <EditorialCrossLinks currentPath={PATH} />
    </article>
  )
}
