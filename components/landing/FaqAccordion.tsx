"use client"

import { useState } from "react"
import { CaretDown } from "@phosphor-icons/react"
import type { FAQ } from "@/lib/site"

export function FaqAccordion({
  eyebrow = "People Also Ask",
  heading = "Frequently Asked Questions",
  faqs,
}: {
  eyebrow?: string
  heading?: string
  faqs: FAQ[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      aria-labelledby="editorial-faq-heading"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
          {eyebrow}
        </p>
        <h2
          id="editorial-faq-heading"
          className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
        >
          {heading}
        </h2>

        <div className="mt-8 divide-y divide-[#E5E2DC] rounded-xl border border-[#E5E2DC] bg-white">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-trigger-${index}`
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F5132] sm:px-6"
                  >
                    <span className="text-base font-semibold text-[#141413]">
                      {faq.question}
                    </span>
                    <CaretDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 text-[#57534E] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0F5132]" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-sm leading-7 text-[#57534E] sm:px-6 sm:text-[0.9375rem]"
                >
                  {faq.answer}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
