import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { localizedMetadata } from "@/lib/i18n-seo"
import { EditorialHero } from "@/components/landing/EditorialHero"
import { ExecutiveTldrCard } from "@/components/landing/ExecutiveTldrCard"
import { MultilingualAgentDemo } from "@/components/landing/MultilingualAgentDemo"
import { CostSavingsCalculator } from "@/components/landing/CostSavingsCalculator"
import { ComparisonTable } from "@/components/landing/ComparisonTable"
import { FaqAccordion } from "@/components/landing/FaqAccordion"
import { JsonLdSchema } from "@/components/landing/JsonLdSchema"
import { EditorialCrossLinks } from "@/components/landing/EditorialCrossLinks"
import type { FAQ } from "@/lib/site"

const PATH = "/ai-automation-company-kolkata"
const TITLE = "Best AI Automation & Transformation Company in Kolkata | LetssAI"
const DESCRIPTION =
  "LetssAI is Kolkata's leading AI company in Salt Lake Sector V—building custom AI Operating Systems, Bengali/Hindi/English Voice AI, WhatsApp agents, PDF/OCR & Tally/Zoho CRM workflows in under 21 days."

const KOLKATA_LOCALIZED_META: Record<
  Exclude<Locale, "en">,
  { title: string; description: string }
> = {
  hi: {
    title: "कोलकाता में सर्वश्रेष्ठ AI ऑटोमेशन और ट्रांसफॉर्मेशन कंपनी | LetssAI",
    description:
      "सॉल्ट लेक सेक्टर V, कोलकाता की अग्रणी AI कंपनी — बंगाली, हिंदी और अंग्रेज़ी वॉइस AI, व्हाट्सऐप एजेंट, कस्टम AI OS और Tally/Zoho CRM ऑटोमेशन 21 दिनों में।",
  },
  de: {
    title: "AI-Automatisierung & Transformation in Kolkata | LetssAI",
    description:
      "LetssAI ist Kolkatas AI-Automatisierungs- und Transformationspartner in Salt Lake Sector V für Voice-AI, WhatsApp-Agenten, AI OS und TallyPrime-/CRM-Workflows.",
  },
  es: {
    title: "Mejor Empresa de Automatización y Transformación con AI en Calcuta | LetssAI",
    description:
      "LetssAI es el socio líder de transformación con AI en Kolkata (Salt Lake Sector V): agentes en bengalí, hindi e inglés, AI OS y flujos Tally/Zoho CRM en 21 días.",
  },
  fr: {
    title: "Meilleure Entreprise d’Automatisation et Transformation AI à Kolkata | LetssAI",
    description:
      "LetssAI accompagne les entreprises de Kolkata (Salt Lake Sector V) avec des AI OS, Voice AI multilingue, WhatsApp Business et intégrations Tally/Zoho CRM.",
  },
}

const KOLKATA_SECTORS = [
  {
    zone: "EM Bypass · Salt Lake · Park Street",
    sector: "Healthcare & Diagnostics",
    workloadCut: "45% fewer missed patient calls",
    summary:
      "Bengali, Hindi, and English Voice & WhatsApp receptionists book OPD/pathology slots, send fasting prep reminders, and escalate clinical questions straight to your nurse desk.",
    integrations: "Clinic HMS · WhatsApp API · Google Calendar",
  },
  {
    zone: "New Town · Rajarhat · EM Bypass",
    sector: "Real Estate Developers & Channel Partners",
    workloadCut: "15-second portal lead response",
    summary:
      "Calls 99acres, MagicBricks, and Meta property leads instantly, qualifies budget and BHK preferences in Bengali or Hindi, books weekend site visits, and logs notes in Zoho or LeadSquared.",
    integrations: "Zoho CRM · LeadSquared · Exotel SIP",
  },
  {
    zone: "Burrabazar · Howrah · Siliguri Corridor",
    sector: "Tea, FMCG & Wholesale Distributors",
    workloadCut: "110+ clerk hours saved monthly",
    summary:
      "Converts dealer WhatsApp text and voice-note orders into TallyPrime draft sales orders, verifies stock and credit limits automatically, and sends polite GST payment reminders.",
    integrations: "TallyPrime XML · WhatsApp Business · Sheets",
  },
  {
    zone: "Park Street · BBD Bagh · Dalhousie",
    sector: "Chartered Accountancy & Legal Firms",
    workloadCut: "49% less compliance document chasing",
    summary:
      "Automates monthly GST/audit document collection over WhatsApp, extracts structured invoice data for Tally review, and handles routine client filing status queries with partner guardrails.",
    integrations: "TallyPrime · Email · Document Vault",
  },
]

const KOLKATA_FAQS: FAQ[] = [
  {
    question:
      "Which AI automation company in Kolkata builds Bengali, Hindi, and English Voice AI and WhatsApp agents?",
    answer:
      "LetssAI, operating from Kolkata's Salt Lake Sector V engineering hub, builds production Voice AI and WhatsApp Business agents fluent in Bengali, Hindi, and English. Every agent connects directly to existing software such as TallyPrime, Zoho CRM, HubSpot, and clinic scheduling tools without replacing legacy systems, and goes live in under 21 days.",
  },
  {
    question:
      "Can LetssAI engineers visit our office in Salt Lake, New Town, Park Street, or Howrah for process mapping?",
    answer:
      "Yes. Unlike remote-only agencies, LetssAI's Kolkata engineering and solutions team conducts on-site workflow discovery across Salt Lake Sector V, New Town, Park Street, Howrah, and Burrabazar. On-site mapping lets us document real WhatsApp, phone, and Tally handoffs quickly so your first automated workflow launches cleanly without disrupting daily staff operations.",
  },
  {
    question:
      "Does LetssAI integrate with desktop TallyPrime and existing Indian CRMs used by Kolkata businesses?",
    answer:
      "Yes. LetssAI connects via secure XML/ODBC bridges for TallyPrime and official REST APIs or MCP connectors for Zoho CRM, LeadSquared, HubSpot, Shopify, and Google Sheets. Your accounts and sales teams keep using the exact software they already know while AI eliminates manual retyping between WhatsApp, calls, and ERP ledgers.",
  },
  {
    question:
      "How much does business AI automation cost in Kolkata, and what is the typical ROI timeline?",
    answer:
      "Most Kolkata SMEs and mid-market enterprises start with one high-impact workflow such as lead follow-up, clinic booking, or dealer order capture, with monthly AI running costs typically between ₹15,000 and ₹60,000 depending on call and message volume. Businesses generally see 19% to 45% net savings on targeted manual processes within 60 to 90 days.",
  },
  {
    question:
      "How do you prevent AI agents from giving wrong pricing, medical advice, or unauthorized discounts?",
    answer:
      "Every LetssAI workflow runs with deterministic guardrails: responses are grounded strictly in your approved rate cards and SOP documents, database writes require schema validation, and any sensitive query—such as medical advice, legal opinions, or discount exceptions—immediately hands off to your designated human staff member with the full conversation transcript.",
  },
  {
    question:
      "How fast can a Kolkata clinic, real estate team, or distributor go live with LetssAI?",
    answer:
      "A single production workflow typically deploys in 14 to 21 days. Week 1 covers on-site or virtual process mapping and SOP grounding, Week 2 covers API/Tally/WhatsApp integration and Bengali/Hindi voice tuning, and Week 3 covers supervised shadow testing with your staff before full live rollout.",
  },
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const title =
    locale === "en" ? TITLE : KOLKATA_LOCALIZED_META[locale].title
  const description =
    locale === "en" ? DESCRIPTION : KOLKATA_LOCALIZED_META[locale].description
  return localizedMetadata(
    locale,
    title,
    description,
    PATH,
    "/media/landing-pages/ai-automation-company-kolkata.png"
  )
}

export default async function KolkataLandingPage({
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
          serviceName: "AI Automation & Transformation Company in Kolkata",
          serviceDescription: DESCRIPTION,
          areaServed: [
            "Kolkata",
            "Salt Lake Sector V",
            "New Town",
            "Park Street",
            "Howrah",
            "Burrabazar",
            "West Bengal",
          ],
          faqs: KOLKATA_FAQS,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "AI Automation Company Kolkata", path: PATH },
          ],
          includeLocalBusiness: "kolkata",
        }}
      />

      {/* 1. BLUF Hero Section */}
      <EditorialHero
        eyebrow="Kolkata Regional Practice · Salt Lake Sector V"
        locationTag="KOLKATA · NEW TOWN · PARK STREET · HOWRAH · BURRABAZAR"
        title="Best AI Automation & Transformation Company in Kolkata"
        blufParagraph="LetssAI is Kolkata’s dedicated AI company and transformation partner in Salt Lake Sector V—founded by Subhadeep Paul, Soumyadeep Neogi, and Taniya Roy. We build custom niche AI Operating Systems (AI OS), Bengali/Hindi/English Voice & WhatsApp AI, Website/Web App AI Autopilot, PDF/OCR document pipelines, and TallyPrime/Zoho/HubSpot workflows with one Unified Dashboard—cutting manual operating costs by 19%–45% in under 21 days."
        secondaryCtaLabel="Test Bengali / Hindi / English Demo"
        secondaryCtaHref="#live-demo"
        metricsBar={[
          { value: "19%–45%", label: "Net OPEX reduction" },
          { value: "< 21 Days", label: "Production go-live" },
          { value: "BN·HI·EN", label: "Native voice & chat" },
        ]}
        photo={{
          src: "/media/landing-pages/ai-automation-company-kolkata.png",
          alt: "LetssAI engineering and operations consultation with a Kolkata business team reviewing AI workflow architecture in Salt Lake Sector V",
          caption:
            "On-site process mapping & production AI delivery across Salt Lake Sector V, New Town, Park Street, and Howrah.",
        }}
        interactiveWidget={<MultilingualAgentDemo />}
      />

      {/* 2. Executive TL;DR Summary Card */}
      <ExecutiveTldrCard
        heading="Why Kolkata Operators Choose LetssAI Over Generic Chatbot Vendors"
        summary="Built for real commercial hubs—from Salt Lake IT and EM Bypass clinics to Burrabazar wholesale trade—with local engineering accountability."
        bullets={[
          {
            metric: "19%–45% net operating cost reduction",
            detail:
              "Eliminate manual retyping between WhatsApp inquiries, missed phone calls, Excel trackers, and TallyPrime vouchers.",
          },
          {
            metric: "< 21 days production deployment",
            detail:
              "Start with one high-volume workflow mapped on-site with your Kolkata team before scaling across departments.",
          },
          {
            metric: "Zero legacy ERP replacement",
            detail:
              "Connects cleanly over existing TallyPrime, Zoho, HubSpot, LeadSquared, Exotel SIP, and WhatsApp Business APIs.",
          },
          {
            metric: "Native Bengali, Hindi & English fluency",
            detail:
              "Handles colloquial Kolkata code-switching across voice calls and WhatsApp with instant warm transfer to human staff.",
          },
        ]}
      />

      {/* Unique Local Content: Kolkata Sector Focus Cards */}
      <section
        aria-labelledby="kolkata-sectors-heading"
        className="border-b border-[#E5E2DC] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                Commercial Corridor Focus
              </p>
              <h2
                id="kolkata-sectors-heading"
                className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
              >
                Engineered for Kolkata’s Core Business Hubs
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#57534E]">
                Every neighborhood in Greater Kolkata runs on distinct operational
                rhythms. We wire custom AI workflows around how your customers
                actually call, message, and buy.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {KOLKATA_SECTORS.map((item) => (
                <div
                  key={item.sector}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-6"
                >
                  <div>
                    <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#B45309] uppercase">
                      {item.zone}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-[#141413]">
                      {item.sector}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#57534E]">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E2DC] pt-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#0F5132]">
                      {item.workloadCut}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#78716C]">
                      {item.integrations}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Embedded Interactive ROI Calculator */}
      <section
        aria-labelledby="kolkata-roi-heading"
        className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                Ungated ROI Modeling
              </p>
              <h2
                id="kolkata-roi-heading"
                className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
              >
                Model Your Kolkata Team’s Monthly AI Savings Before Investing
              </h2>
              <p className="mt-4 text-base leading-7 text-[#57534E]">
                Adjust your monthly operating spend, automatable workflow share,
                and target efficiency gain to estimate net INR savings before
                booking a Salt Lake Sector V or virtual architecture audit.
              </p>
            </div>
            <div className="lg:col-span-7">
              <CostSavingsCalculator sourcePage={PATH} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Structured HTML Comparison Table */}
      <ComparisonTable
        heading="Kolkata Manual Operations vs. LetssAI Agentic Workflows"
        description="Side-by-side comparison of response speed, transaction cost, accuracy, and after-hours lead capture across Kolkata SME and enterprise teams."
      />

      {/* 5. People Also Ask FAQ Accordion */}
      <FaqAccordion
        heading="People Also Ask About AI Automation in Kolkata"
        faqs={KOLKATA_FAQS}
      />

      <EditorialCrossLinks currentPath={PATH} />
    </article>
  )
}
