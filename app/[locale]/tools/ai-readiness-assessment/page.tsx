import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { localizedMetadata } from "@/lib/i18n-seo"
import { Link } from "@/i18n/navigation"
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr"
import { ReadinessAssessment } from "@/components/landing/ReadinessAssessment"
import { JsonLdSchema } from "@/components/landing/JsonLdSchema"
import { EditorialCrossLinks } from "@/components/landing/EditorialCrossLinks"
import type { FAQ } from "@/lib/site"

const PATH = "/tools/ai-readiness-assessment"
const TITLE = "Interactive Business AI Readiness Assessment (0–100 Score) | LetssAI"
const DESCRIPTION =
  "Score your company's Data Hygiene, Process Repeatability, Integration APIs, and Governance in 2 minutes. Free, ungated 8-question 2027 Business AI Readiness Assessment."

const TOOL_FAQS: FAQ[] = [
  {
    question: "How is the 0–100 Business AI Readiness Score calculated?",
    answer:
      "Each of the 8 diagnostic questions evaluates one of four core pillars—Data Hygiene, Process Repeatability, Integration APIs, and Governance—contributing up to 12.5 points per question (25 points per pillar, 100 points total). Your combined score maps automatically to Siloed (0–34), Assisted (35–59), Connected (60–82), or Agentic (83–100).",
  },
  {
    question: "Do I need to enter my email to see my readiness score?",
    answer:
      "No. Your live 0–100 score, 4-pillar percentages, maturity tier, and 90-day priority recommendation update immediately on screen with zero email gate. Submitting your details to receive a customized 2027 PDF Execution Checklist is optional.",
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

export default async function AiReadinessAssessmentToolPage({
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
          serviceName: "Business AI Readiness Assessment Tool",
          serviceDescription: DESCRIPTION,
          areaServed: ["India", "Worldwide"],
          faqs: TOOL_FAQS,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "2027 AI Readiness Guide", path: "/ai-readiness-guide-2027" },
            { name: "AI Readiness Assessment", path: PATH },
          ],
          webAppTool: {
            name: "LetssAI Business AI Readiness Assessment",
            description: DESCRIPTION,
          },
        }}
      />

      <section className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/ai-readiness-guide-2027"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5132] hover:underline"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Read the Full 5-Chapter 2027 AI Readiness Guide
            </Link>
            <Link
              href="/tools/ai-cost-savings-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#57534E] hover:text-[#0F5132]"
            >
              Switch to Cost Savings Calculator
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
            LetssAI Interactive Diagnostic Tool
          </p>
          <h1 className="font-editorial mt-2 text-3xl leading-tight text-[#141413] sm:text-5xl">
            Business AI Readiness Assessment
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[#57534E]">
            Benchmark your organization’s data hygiene, process repeatability,
            CRM/ERP API access, and governance in under two minutes to identify
            your highest-ROI 2027 AI workflow.
          </p>

          <div className="mt-8">
            <ReadinessAssessment sourcePage={PATH} />
          </div>
        </div>
      </section>

      <EditorialCrossLinks currentPath="/ai-readiness-guide-2027" />
    </article>
  )
}
