import type { FAQ } from "@/lib/site"
import { FAQAccordion } from "./FAQAccordion"

export function FAQSection({
  faqs,
  title = "FAQ – AI transformation",
  intro,
  eyebrow = "Frequently Asked",
}: {
  faqs: FAQ[]
  title?: string
  intro?: string
  eyebrow?: string
}) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-y border-[#E2E6E2] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {eyebrow && (
            <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#0F5132] uppercase">
              {eyebrow}
            </p>
          )}
          <h2
            id="faq-heading"
            className="font-editorial mt-2.5 text-3xl leading-[1.14] font-normal tracking-[-0.02em] text-[#052E16] sm:text-[2.25rem]"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-3 max-w-[44ch] text-sm leading-6 text-[#525252] sm:text-[0.9375rem]">
              {intro}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <FAQAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  )
}
