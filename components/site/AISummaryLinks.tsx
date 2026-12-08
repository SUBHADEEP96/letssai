import type { ComponentType } from "react"
import { getTranslations } from "next-intl/server"
import {
  aiSummaryProviders,
  buildAISummaryUrl,
  type AISummaryProviderId,
} from "@/lib/ai-summary-links"
import {
  GeminiIcon,
  GrokIcon,
  OpenAIIcon,
  PerplexityIcon,
  type IconProps,
} from "./AISummaryIcons"

const providerIcons = {
  chatgpt: OpenAIIcon,
  "google-ai-mode": GeminiIcon,
  perplexity: PerplexityIcon,
  grok: GrokIcon,
} satisfies Record<AISummaryProviderId, ComponentType<IconProps>>

export async function AISummaryLinks({
  className = "mt-6",
  listClassName = "flex gap-3",
}: {
  className?: string
  listClassName?: string
} = {}) {
  const t = await getTranslations("footer.aiSummary")

  return (
    <div className={className} role="group" aria-label={t("title")}>
      <ul className={listClassName}>
        {aiSummaryProviders.map((provider) => {
          const Icon = providerIcons[provider.id]
          const label = `${t("askProvider", { provider: provider.label })} — ${t("opensNewTab")}`
          return (
            <li key={provider.id}>
              <a
                href={buildAISummaryUrl(provider)}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label={label}
                aria-describedby="ai-summary-disclaimer"
                title={label}
                className="relative inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-white/50 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:bg-white/25 motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-5 items-center justify-center"
                >
                  <Icon size={20} />
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      <p id="ai-summary-disclaimer" className="sr-only">
        {t("disclaimer")}
      </p>
    </div>
  )
}
