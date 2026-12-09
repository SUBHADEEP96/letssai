import dynamic from "next/dynamic"
import { getTranslations, setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { HomeHero } from "@/components/sections/HomeHero"
import { TrustedByCarousel } from "@/components/sections/TrustedByCarousel"
import { FAQSection } from "@/components/site/FAQSection"
import { CTASection } from "@/components/site/CTASection"
import { JsonLd } from "@/components/seo/JsonLd"
import { faqSchema } from "@/lib/seo"
import { homeFaqs } from "@/lib/site"
import { ToolsSection } from "@/components/sections/ToolsSection"
import { localizedMetadata } from "@/lib/i18n-seo"
import { getPageSeo } from "@/lib/page-seo"

const VoiceConversationShowcase = dynamic(() =>
  import("@/components/sections/VoiceConversationShowcase").then(
    (mod) => mod.VoiceConversationShowcase
  )
)

const AgenticSupportSuite = dynamic(() =>
  import("@/components/sections/AgenticSupportSuite").then(
    (mod) => mod.AgenticSupportSuite
  )
)

const GlobalDeliveryMap = dynamic(() =>
  import("@/components/site/GlobalDeliveryMap").then(
    (mod) => mod.GlobalDeliveryMap
  )
)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const seo = getPageSeo("/", locale)
  return localizedMetadata(locale, seo.title, seo.description, "/")
}
export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("home")
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <HomeHero />
      <TrustedByCarousel />
      <VoiceConversationShowcase />
      <AgenticSupportSuite />
      <ToolsSection title={t("toolsTitle")} description={t("toolsText")} />
      <FAQSection faqs={homeFaqs} />
      <GlobalDeliveryMap />
      <CTASection title="" text="" />
    </>
  )
}
