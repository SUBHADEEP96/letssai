"use client"

import { useId, useState } from "react"
import type { FAQ } from "@/lib/site"

export function FaqAccordion({
  eyebrow = "People Also Ask",
  heading = "Frequently Asked Questions",
  lead,
  faqs,
}: {
  eyebrow?: string
  heading?: string
  lead?: string
  faqs: FAQ[]
}) {
  const prefix = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="editorial-faq-heading"
      className="scroll-mt-20 border-b border-[#E2E6E2] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {eyebrow && (
            <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#0F5132] uppercase">
              {eyebrow}
            </p>
          )}
          <h2
            id="editorial-faq-heading"
            className="font-editorial mt-2.5 text-3xl leading-[1.14] font-normal tracking-[-0.02em] text-[#052E16] sm:text-[2.25rem]"
          >
            {heading}
          </h2>
          {lead && (
            <p className="mt-3 max-w-[44ch] text-sm leading-6 text-[#525252] sm:text-[0.9375rem]">
              {lead}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <div className="divide-y divide-[#E2E6E2] border-y border-[#E2E6E2]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              const panelId = `${prefix}-panel-${index}`
              const buttonId = `${prefix}-trigger-${index}`

              return (
                <div key={faq.question} className="py-5">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-medium text-[#052E16] transition-colors hover:text-[#0F5132] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5132]"
                    >
                      <span>{faq.question}</span>
                      <svg
                        viewBox="0 0 20 20"
                        className={`size-5 shrink-0 text-[#0F5132] transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M10 4v12M4 10h12"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-3 pr-8 text-sm leading-7 text-[#404040] sm:text-[0.9375rem]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
