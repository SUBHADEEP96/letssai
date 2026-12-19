"use client"

import { useId, useState } from "react"
import type { FAQ } from "@/lib/site"

function renderFormattedAnswer(text: string) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
  if (!linkRegex.test(text)) return text

  const parts = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    const [, label, url] = match
    parts.push(
      <a
        key={`${url}-${match.index}`}
        href={url}
        className="font-medium text-[#016630] underline decoration-[#0F5132]/35 underline-offset-4 hover:text-[#052E16] hover:decoration-[#0F5132]"
      >
        {label}
      </a>
    )
    lastIndex = regex.lastIndex
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }
  return parts
}

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const prefix = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div
      itemScope
      itemType="https://schema.org/FAQPage"
      className="divide-y divide-[#E2E6E2] border-y border-[#E2E6E2]"
    >
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index
        const panelId = `${prefix}-panel-${index}`
        const triggerId = `${prefix}-trigger-${index}`

        return (
          <div
            key={faq.question}
            itemScope
            itemProp="mainEntity"
            itemType="https://schema.org/Question"
            className="py-5"
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-medium text-[#052E16] transition-colors hover:text-[#0F5132] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5132]"
              >
                <span itemProp="name">{faq.question}</span>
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

            {/* Answer Region - uses CSS Grid animation so content stays crawlable in DOM by search engines & AI bots */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              itemScope
              itemProp="acceptedAnswer"
              itemType="https://schema.org/Answer"
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  itemProp="text"
                  className="mt-3 pr-8 text-sm leading-7 text-[#404040] sm:text-[0.9375rem]"
                >
                  {renderFormattedAnswer(faq.answer)}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
