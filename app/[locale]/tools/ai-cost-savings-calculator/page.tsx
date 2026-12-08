import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { localizedMetadata } from "@/lib/i18n-seo"
import { Link } from "@/i18n/navigation"
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr"
import { CostSavingsCalculator } from "@/components/landing/CostSavingsCalculator"
import { JsonLdSchema } from "@/components/landing/JsonLdSchema"
import { EditorialCrossLinks } from "@/components/landing/EditorialCrossLinks"
import type { FAQ } from "@/lib/site"

const PATH = "/tools/ai-cost-savings-calculator"
const TITLE = "AI Business Cost Savings Calculator (INR ₹) | LetssAI"
const DESCRIPTION =
  "Calculate your business's net monthly and annual INR operating cost savings from AI workflow automation. Free interactive OPEX calculator by LetssAI."

const TOOL_FAQS: FAQ[] = [
  {
    question: "What formula does the LetssAI AI Cost Savings Calculator use?",
    answer:
      "Net Monthly Savings equals (Monthly Operating Expenses × Automatable Process Share % × Achievable Cost Reduction %) minus Estimated Monthly AI Running Costs. Net Annual Savings multiplies net monthly savings by 12, and Overall Operating Cost Reduction divides net monthly savings by total monthly operating expenses.",
  },
  {
    question: "Can I share my exact calculator numbers with LetssAI for an audit?",
    answer:
      "Yes. Clicking 'Discuss Your AI Transformation with LetssAI' opens an inline drawer pre-filled with your exact slider values and calculated INR projections so our solutions engineers review your real operational economics immediately.",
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
    "/media/landing-pages/reduce-business-operating-costs-ai-2027.png"
  )
}

export default async function AiCostSavingsCalculatorToolPage({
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
          serviceName: "AI Business Cost Savings Calculator",
          serviceDescription: DESCRIPTION,
          areaServed: ["India", "Worldwide"],
          faqs: TOOL_FAQS,
          breadcrumbs: [
            { name: "Home", path: "/" },
            {
              name: "Reduce Operating Costs with AI (2027)",
              path: "/reduce-business-operating-costs-ai-2027",
            },
            { name: "AI Cost Savings Calculator", path: PATH },
          ],
          webAppTool: {
            name: "LetssAI AI Business Cost Savings Calculator",
            description: DESCRIPTION,
          },
        }}
      />

      <section className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/reduce-business-operating-costs-ai-2027"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5132] hover:underline"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Read the Full 2027 Cost Reduction Guide
            </Link>
            <Link
              href="/tools/ai-readiness-assessment"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#57534E] hover:text-[#0F5132]"
            >
              Take AI Readiness Assessment
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
            LetssAI Financial Modeling Tool
          </p>
          <h1 className="font-editorial mt-2 text-3xl leading-tight text-[#141413] sm:text-5xl">
            AI Business Cost Savings Calculator
          </h1>
          <p className="mt-3 text-base leading-7 text-[#57534E]">
            Estimate net monthly and annual INR savings by modeling your monthly
            operating expenses, automatable process share, expected reduction,
            and ongoing AI running cost.
          </p>

          <div className="mt-8">
            <CostSavingsCalculator sourcePage={PATH} />
          </div>
        </div>
      </section>

      <EditorialCrossLinks currentPath="/reduce-business-operating-costs-ai-2027" />
    </article>
  )
}
