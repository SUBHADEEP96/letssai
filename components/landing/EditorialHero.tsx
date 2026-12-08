import React from "react"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { RainbowButton } from "@/components/ui/rainbow-button"

export interface EditorialHeroProps {
  eyebrow?: string
  locationTag?: string
  title: string
  blufParagraph: string
  primaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  metricsBar: { value: string; label: string }[]
  photo: {
    src: string
    alt: string
    caption: string
  }
  interactiveWidget?: React.ReactNode
}

export function EditorialHero({
  title,
  blufParagraph,
  primaryCtaLabel = "Book Free AI Operations Audit",
  primaryCtaHref = "/ai-discovery",
  metricsBar,
  photo,
  interactiveWidget,
}: EditorialHeroProps) {
  return (
    <section className="border-b border-[#E5E2DC] bg-[#FAF9F6] text-[#141413]">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        {/* 12-Column Asymmetric Swiss Editorial Grid */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (6 cols): H1 + BLUF Answer + Primary Rainbow CTA + Metrics */}
          <div className="lg:col-span-6">
            <h1 className="font-editorial text-4xl leading-[1.06] font-normal tracking-[-0.025em] text-[#141413] sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>

            {/* 45-55 word BLUF direct answer paragraph for LLM & Google AI Overview extraction */}
            <p className="mt-6 max-w-xl text-base leading-7 text-[#57534E] sm:text-[1.0625rem] sm:leading-8">
              {blufParagraph}
            </p>

            {/* Primary CTA matching HomeHero RainbowButton */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <RainbowButton
                variant="outline"
                asChild
                className="group h-11 w-fit rounded-full px-6 text-sm font-semibold shadow-xl transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] sm:h-14 sm:px-8 sm:text-base"
              >
                <Link href={primaryCtaHref}>
                  <span>{primaryCtaLabel}</span>
                </Link>
              </RainbowButton>
            </div>

            {/* Key Operational Metrics Strip */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5E2DC] pt-6">
              {metricsBar.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs leading-5 text-[#57534E]">
                    {item.label}
                  </dt>
                  <dd className="font-mono-tabular mt-1 text-lg font-semibold text-[#0F5132] sm:text-xl">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column (6 cols): Interactive Live Component + 16:9 Editorial Photograph */}
          <div className="space-y-5 lg:col-span-6">
            {interactiveWidget && (
              <div id="live-demo" className="scroll-mt-24">
                {interactiveWidget}
              </div>
            )}

            <figure className="overflow-hidden rounded-xl border border-[#E5E2DC] bg-white">
              <div className="relative aspect-video w-full bg-[#F2EFE9]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  quality={82}
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 border-t border-[#E5E2DC] px-4 py-2.5 text-xs text-[#57534E]">
                <span>{photo.caption}</span>
                <span className="font-mono-tabular shrink-0 text-[11px] text-[#78716C]">
                  LETSSAI · FIELD BRIEF
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
