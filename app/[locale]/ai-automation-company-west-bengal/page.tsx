import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { RegionalLandingPage } from "@/components/landing/RegionalLandingPage"
import {
  getRegionalHub,
  getRegionalHubMetadata,
} from "@/lib/landing-pages/regional-hubs"

const HUB = getRegionalHub("west-bengal")!

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  return getRegionalHubMetadata(HUB, locale)
}

export default async function WestBengalLandingPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return <RegionalLandingPage hub={HUB} />
}
