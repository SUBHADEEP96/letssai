import { Link } from "@/i18n/navigation"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"
import { RainbowButton } from "@/components/ui/rainbow-button"

const LANDING_LINKS = [
  {
    href: "/ai-automation-company-kolkata",
    tag: "KOLKATA HUB",
    title: "AI Automation Company in Kolkata",
  },
  {
    href: "/ai-automation-company-india",
    tag: "PAN-INDIA",
    title: "AI Automation Company in India",
  },
  {
    href: "/ai-transformation-eastern-india",
    tag: "EASTERN CORRIDOR",
    title: "AI Transformation in Eastern India",
  },
  {
    href: "/ai-readiness-guide-2027",
    tag: "2027 EXECUTIVE GUIDE",
    title: "2027 Business AI Readiness Guide",
  },
  {
    href: "/reduce-business-operating-costs-ai-2027",
    tag: "ROI CALCULATOR",
    title: "Reduce Operating Costs with AI (2027)",
  },
]

export function EditorialCrossLinks({ currentPath }: { currentPath: string }) {
  const related = LANDING_LINKS.filter((item) => item.href !== currentPath)

  return (
    <section
      aria-label="Explore related LetssAI guides and regional hubs"
      className="bg-white py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E2DC] pb-5">
          <div>
            <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              Continue Reading
            </p>
            <h2 className="font-editorial mt-1 text-2xl text-[#141413]">
              Regional Hubs, Guides & Interactive AI ROI Tools
            </h2>
          </div>
          <RainbowButton
            variant="outline"
            asChild
            className="group h-11 w-fit rounded-full px-6 text-sm font-semibold shadow-xl transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] sm:h-12 sm:px-7 sm:text-sm"
          >
            <Link href="/ai-discovery">
              <span>Book Free AI Operations Audit</span>
            </Link>
          </RainbowButton>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-4 transition-colors hover:border-[#0F5132] hover:bg-white"
            >
              <div>
                <span className="font-mono-tabular text-[10px] font-semibold tracking-[0.12em] text-[#57534E] uppercase">
                  {item.tag}
                </span>
                <p className="mt-2 text-sm font-semibold text-[#141413] group-hover:text-[#0F5132]">
                  {item.title}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132]">
                Explore
                <ArrowRight size={12} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
