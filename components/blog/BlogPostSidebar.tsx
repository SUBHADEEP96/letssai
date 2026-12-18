"use client"

import { useEffect, useState } from "react"
import { Link } from "@/i18n/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CaretDown,
  CaretUp,
  Sparkle,
} from "@phosphor-icons/react"
import {
  GeminiIcon,
  GrokIcon,
  OpenAIIcon,
  PerplexityIcon,
} from "@/components/site/AISummaryIcons"
import type { SidebarInsight } from "@/lib/blog-data"

export interface TocItem {
  id: string
  label: string
}

interface BlogPostSidebarProps {
  toc: TocItem[]
  articleTitle: string
  articleUrl: string
  insights: SidebarInsight[]
}

const RELATED_LINKS = [
  {
    label: "2027 Business AI Readiness Guide",
    href: "/ai-readiness-guide-2027",
  },
  {
    label: "Reduce Operating Costs with AI (2027)",
    href: "/reduce-business-operating-costs-ai-2027",
  },
  {
    label: "AI Automation Company in Kolkata",
    href: "/ai-automation-company-kolkata",
  },
  {
    label: "AI Automation Company in India",
    href: "/ai-automation-company-india",
  },
  {
    label: "AI System Integration (API & MCP)",
    href: "/services/ai-system-integration",
  },
  {
    label: "LetssAI Official AI Information",
    href: "/ai-information",
  },
]

const FOUNDERS = [
  { name: "Subhadeep Paul", role: "Co-Founder", initials: "SP" },
  { name: "Soumyadeep Neogi", role: "Co-Founder", initials: "SN" },
  { name: "Taniya Roy", role: "Co-Founder", initials: "TR" },
]

function GoogleGIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.63H1.27a12 12 0 0 0 0 10.74l4-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.63l4 3.09c.95-2.85 3.6-4.97 6.73-4.97Z"
      />
    </svg>
  )
}

export function BlogPostSidebar({
  toc,
  articleTitle,
  articleUrl,
  insights,
}: BlogPostSidebarProps) {
  const [tocOpen, setTocOpen] = useState(true)
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "")
  const [insightIndex, setInsightIndex] = useState(0)

  useEffect(() => {
    if (toc.length === 0 || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          )
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
    )

    for (const item of toc) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [toc])

  const summaryPrompt = encodeURIComponent(
    `Summarize the key business takeaways from "${articleTitle}" at ${articleUrl} and explain how LetssAI helps businesses implement AXO.`
  )

  const aiProviders = [
    {
      name: "ChatGPT",
      href: `https://chatgpt.com/?q=${summaryPrompt}`,
      icon: OpenAIIcon,
    },
    {
      name: "Perplexity",
      href: `https://www.perplexity.ai/search/new?q=${summaryPrompt}`,
      icon: PerplexityIcon,
    },
    {
      name: "Gemini",
      href: `https://www.google.com/search?udm=50&aep=11&q=${summaryPrompt}`,
      icon: GeminiIcon,
    },
    {
      name: "Grok",
      href: `https://x.com/i/grok?text=${summaryPrompt}`,
      icon: GrokIcon,
    },
  ]

  const currentInsight = insights[insightIndex] ?? insights[0]

  const prevInsight = () =>
    setInsightIndex((prev) => (prev - 1 + insights.length) % insights.length)
  const nextInsight = () =>
    setInsightIndex((prev) => (prev + 1) % insights.length)

  return (
    <aside
      aria-label="Article navigation and resources"
      className="space-y-5 lg:sticky lg:top-24 lg:self-start"
    >
      {/* 1. Collapsible Table of Contents */}
      <div className="rounded-xl border border-[#e5e2dc] bg-white p-5 shadow-[0_1px_2px_rgba(20,20,19,0.03)]">
        <button
          type="button"
          onClick={() => setTocOpen((open) => !open)}
          aria-expanded={tocOpen}
          className="flex w-full items-center justify-between gap-2 text-left text-xs font-bold tracking-[0.14em] text-[#141413] uppercase"
        >
          <span>Table of Contents</span>
          {tocOpen ? (
            <CaretUp size={15} weight="bold" aria-hidden="true" />
          ) : (
            <CaretDown size={15} weight="bold" aria-hidden="true" />
          )}
        </button>

        {tocOpen && (
          <nav aria-label="Table of contents" className="mt-3.5">
            <ul className="space-y-1.5 border-l border-[#e5e2dc]">
              {toc.map((item) => {
                const isActive = activeId === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={`-ml-px block border-l-2 py-1 pl-3.5 text-[13px] leading-snug transition-colors ${
                        isActive
                          ? "border-[#016630] font-semibold text-[#016630]"
                          : "border-transparent text-[#57534e] hover:border-emerald-700/40 hover:text-[#141413]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </div>

      {/* 2. Add LetssAI as Preferred Source on Google */}
      <a
        href="https://www.google.com/preferences/source?q=letssai.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center gap-3 rounded-xl border border-[#e5e2dc] bg-white px-4 py-3.5 text-sm font-medium text-[#3f3d39] shadow-[0_1px_2px_rgba(20,20,19,0.03)] transition hover:border-[#016630]/35 hover:text-[#052e16] hover:shadow-[0_6px_18px_-10px_rgba(5,46,22,0.18)]"
      >
        <GoogleGIcon />
        <span>
          Add us as preferred source on Google{" "}
          <span
            aria-hidden="true"
            className="inline-block transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        </span>
      </a>

      {/* 3. AI Summary Quick Card */}
      <div className="rounded-xl border border-[#e5e2dc] bg-white p-4 shadow-[0_1px_2px_rgba(20,20,19,0.03)]">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#141413]">
          <Sparkle
            size={15}
            weight="fill"
            className="text-[#016630]"
            aria-hidden="true"
          />
          <span>Summarize this AXO guide with AI</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {aiProviders.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#e5e2dc] bg-[#faf9f6] px-2.5 py-1.5 text-xs font-medium text-[#141413] transition hover:border-[#016630]/40 hover:bg-emerald-50/60 hover:text-[#016630]"
            >
              <Icon size={14} aria-hidden="true" />
              <span>{name}</span>
            </a>
          ))}
        </div>
      </div>

      {/* 3. Free AXO & AI Audit CTA Card with Diagonal Corner Ribbon */}
      <div className="relative overflow-hidden rounded-xl border border-emerald-900/15 bg-white p-5 shadow-[0_4px_20px_-10px_rgba(5,46,22,0.12)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 -right-8 rotate-45 bg-[#016630] px-9 py-0.5 text-[10px] font-bold tracking-[0.14em] text-white uppercase shadow-xs"
        >
          Free Audit
        </div>
        <p className="text-[11px] font-bold tracking-[0.14em] text-[#b45309] uppercase">
          2027 AXO Diagnostic
        </p>
        <h3 className="mt-1.5 pr-8 font-editorial text-xl leading-snug text-[#141413]">
          Is your website ready for AI buyer agents?
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[#57534e]">
          Get a practical 30-minute review of your site’s agent-readiness,
          WebMCP/MCP potential, and highest-ROI workflow.
        </p>
        <Link
          href="/ai-discovery"
          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#016630] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#052e16]"
        >
          <span>Book Free 30-Min Call</span>
          <ArrowRight size={14} weight="bold" aria-hidden="true" />
        </Link>
      </div>

      {/* 4. LetssAI Transformation Team Card with Diagonal Corner Ribbon */}
      <div className="relative overflow-hidden rounded-xl border border-[#e5e2dc] bg-white p-5 shadow-[0_1px_2px_rgba(20,20,19,0.03)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 -right-9 rotate-45 bg-[#052e16] px-9 py-0.5 text-[9px] font-bold tracking-[0.12em] text-emerald-100 uppercase"
        >
          LetssAI
        </div>
        <p className="text-[11px] font-bold tracking-[0.14em] text-[#016630] uppercase">
          Kolkata · India · Worldwide
        </p>
        <h3 className="mt-1.5 pr-6 text-sm font-bold leading-snug text-[#141413]">
          End-to-End AI Transformation Partner
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#57534e]">
          Custom AI OS, AXO web engineering, Voice AI, WhatsApp, and CRM/Tally
          integrations with one unified operations dashboard.
        </p>

        <div className="mt-3.5 space-y-2">
          {FOUNDERS.map((founder) => (
            <div
              key={founder.name}
              className="flex items-center gap-2.5 rounded-lg bg-[#faf9f6] px-2.5 py-1.5"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#052e16] text-[11px] font-bold text-white">
                {founder.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#141413]">
                  {founder.name}
                </p>
                <p className="text-[11px] text-[#57534e]">{founder.role}</p>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/why-letssai"
          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#052e16]/15 bg-[#faf9f6] px-4 py-2 text-xs font-semibold text-[#052e16] transition hover:border-[#016630] hover:bg-[#016630] hover:text-white"
        >
          <span>See Why LetssAI</span>
          <ArrowRight size={13} weight="bold" aria-hidden="true" />
        </Link>
      </div>

      {/* 5. Related Guides & Services */}
      <div className="rounded-xl border border-[#e5e2dc] bg-white p-5 shadow-[0_1px_2px_rgba(20,20,19,0.03)]">
        <p className="text-xs font-bold tracking-[0.14em] text-[#141413] uppercase">
          Related Guides &amp; Hubs
        </p>
        <ul className="mt-3.5 space-y-2.5">
          {RELATED_LINKS.map((item) => (
            <li key={item.href} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#b45309]"
              />
              <Link
                href={item.href}
                className="text-xs leading-relaxed font-medium text-[#3f3d39] transition hover:text-[#016630]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 6. Interactive Proof / Executive Takeaway Switcher */}
      {currentInsight && (
        <div className="rounded-xl border border-[#e5e2dc] bg-white p-5 shadow-[0_1px_2px_rgba(20,20,19,0.03)]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tabular text-[10px] font-semibold tracking-[0.12em] text-[#016630] uppercase">
              {currentInsight.tag}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={prevInsight}
                aria-label="Previous insight"
                className="flex size-6 items-center justify-center rounded-md border border-[#e5e2dc] text-[#57534e] transition hover:border-[#016630] hover:text-[#016630]"
              >
                <ArrowLeft size={12} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextInsight}
                aria-label="Next insight"
                className="flex size-6 items-center justify-center rounded-md border border-[#e5e2dc] text-[#57534e] transition hover:border-[#016630] hover:text-[#016630]"
              >
                <ArrowRight size={12} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-[#ece9e2] bg-[#faf9f6] p-3.5">
            <p className="text-xs leading-relaxed font-medium text-[#141413]">
              “{currentInsight.quote}”
            </p>
            <p className="mt-2.5 text-[11px] font-semibold text-[#57534e]">
              {currentInsight.context}
            </p>
          </div>
        </div>
      )}
    </aside>
  )
}
