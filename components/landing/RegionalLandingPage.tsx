import { ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr"
import { Link } from "@/i18n/navigation"
import { EditorialHero } from "@/components/landing/EditorialHero"
import { ExecutiveTldrCard } from "@/components/landing/ExecutiveTldrCard"
import { RegionalAgentDemo } from "@/components/landing/RegionalAgentDemo"
import { CostSavingsCalculator } from "@/components/landing/CostSavingsCalculator"
import { ComparisonTable } from "@/components/landing/ComparisonTable"
import { FaqAccordion } from "@/components/landing/FaqAccordion"
import { JsonLdSchema } from "@/components/landing/JsonLdSchema"
import { EditorialCrossLinks } from "@/components/landing/EditorialCrossLinks"
import {
  ALL_INDIA_REGIONAL_DIRECTORY,
  type RegionalHubData,
} from "@/lib/landing-pages/regional-hubs"

export function RegionalLandingPage({ hub }: { hub: RegionalHubData }) {
  const nearbyHubs = ALL_INDIA_REGIONAL_DIRECTORY.filter((item) =>
    hub.nearbySlugs.includes(item.slug)
  )

  return (
    <article className="bg-[#FAF9F6] text-[#141413]">
      <JsonLdSchema
        config={{
          path: hub.path,
          serviceName: hub.h1,
          serviceDescription: hub.seoDescription,
          areaServed: hub.areaServed,
          faqs: hub.faqs,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "India AI Hubs", path: "/ai-automation-company-india" },
            { name: hub.h1, path: hub.path },
          ],
          regionalService: {
            slug: hub.slug,
            name: hub.name,
            image: hub.photo.src,
            areaServed: hub.areaServed,
          },
        }}
      />

      {/* 1. BLUF Editorial Hero + Realistic Local iPhone WhatsApp Demo */}
      <EditorialHero
        eyebrow={`${hub.name} AI Practice · ${hub.macroRegion}`}
        locationTag={hub.corridorTag}
        title={hub.h1}
        blufParagraph={hub.blufParagraph}
        metricsBar={hub.metricsBar}
        photo={hub.photo}
        interactiveWidget={<RegionalAgentDemo scenarios={hub.demoScenarios} />}
      />

      {/* 2. Executive TL;DR Answer Engine Magnet */}
      <ExecutiveTldrCard
        heading={hub.tldrHeading}
        summary={hub.tldrSummary}
        bullets={hub.tldrBullets}
      />

      {/* 3. Local Commercial Corridor & Industry Sector Focus */}
      <section
        aria-labelledby={`${hub.slug}-sectors-heading`}
        className="border-b border-[#E5E2DC] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                {hub.name} Commercial Corridor Focus
              </p>
              <h2
                id={`${hub.slug}-sectors-heading`}
                className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
              >
                {hub.sectorsHeading}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#57534E]">
                {hub.sectorsIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {hub.sectors.map((item) => (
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

      {/* 4. AI Operating System, AXO & Unified Dashboard Delivery Band */}
      <section
        aria-labelledby={`${hub.slug}-delivery-heading`}
        className="border-b border-[#E5E2DC] bg-[#052E16] py-14 text-white sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-emerald-300 uppercase">
                {hub.deliveryBadge}
              </p>
              <h2
                id={`${hub.slug}-delivery-heading`}
                className="font-editorial mt-3 text-3xl leading-tight text-white sm:text-4xl"
              >
                {hub.deliveryHeading}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-emerald-100/85 sm:text-base">
                {hub.deliveryBody}
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-6 lg:col-span-5">
              <ul className="space-y-3">
                {hub.deliveryHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-emerald-50"
                  >
                    <CheckCircle
                      size={18}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-emerald-300"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                <Link
                  href="/blog/what-is-agent-experience-optimization-axo"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200 transition hover:text-white"
                >
                  <span>Read our 2027 AXO Guide</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <Link
                  href="/ai-information"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200 transition hover:text-white"
                >
                  <span>Explore LetssAI AI Info</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Embedded Ungated INR ROI Calculator */}
      <section
        aria-labelledby={`${hub.slug}-roi-heading`}
        className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                Ungated INR ROI Modeling
              </p>
              <h2
                id={`${hub.slug}-roi-heading`}
                className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
              >
                {hub.roiHeading}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#57534E]">
                {hub.roiBody}
              </p>
            </div>
            <div className="lg:col-span-7">
              <CostSavingsCalculator sourcePage={hub.path} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Structured Semantic HTML Comparison Table */}
      <ComparisonTable
        heading={hub.comparisonHeading}
        description={hub.comparisonDescription}
      />

      {/* 7. Local People Also Ask FAQ Accordion */}
      <FaqAccordion heading={hub.faqHeading} faqs={hub.faqs} />

      {/* 8. Nearby Regional Hubs Mesh */}
      {nearbyHubs.length > 0 && (
        <section
          aria-label="Nearby LetssAI regional hubs"
          className="border-t border-[#E5E2DC] bg-[#FAF9F6] py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#0F5132] uppercase">
                  Nearby Regional Practices
                </p>
                <h2 className="font-editorial mt-1 text-2xl text-[#141413]">
                  Explore Other LetssAI India AI Hubs
                </h2>
              </div>
              <Link
                href="/ai-automation-company-india"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5132] hover:underline"
              >
                <span>View all 15 India hubs</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {nearbyHubs.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-white p-4 transition-colors hover:border-[#0F5132]"
                >
                  <div>
                    <span className="font-mono-tabular text-[10px] font-semibold tracking-[0.12em] text-[#78716C] uppercase">
                      {item.region}
                    </span>
                    <p className="mt-1.5 text-sm font-semibold text-[#141413] group-hover:text-[#0F5132]">
                      AI Automation Company in {item.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      {item.focus}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132]">
                    Open hub
                    <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Core Editorial Cross-Links */}
      <EditorialCrossLinks currentPath={hub.path} />
    </article>
  )
}
