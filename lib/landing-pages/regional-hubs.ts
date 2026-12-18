import type { Locale } from "@/i18n/routing"
import { localizedMetadata } from "@/lib/i18n-seo"
import { EAST_WEST_REGIONAL_HUBS } from "./regional-hubs-east-west"
import { NORTH_SOUTH_REGIONAL_HUBS } from "./regional-hubs-north-south"
import type { RegionalHubData } from "./regional-hubs-types"

export type {
  RegionalDemoLanguage,
  RegionalDemoScenario,
  RegionalHubData,
  RegionalSector,
  RegionalTldrBullet,
  RegionalTranscriptLine,
} from "./regional-hubs-types"

export const REGIONAL_HUB_LIST: RegionalHubData[] = [
  ...EAST_WEST_REGIONAL_HUBS,
  ...NORTH_SOUTH_REGIONAL_HUBS,
]

export const REGIONAL_HUBS_BY_SLUG: Record<string, RegionalHubData> =
  Object.fromEntries(REGIONAL_HUB_LIST.map((hub) => [hub.slug, hub]))

export function getRegionalHub(slug: string): RegionalHubData | undefined {
  return REGIONAL_HUBS_BY_SLUG[slug]
}

export function getRegionalHubMetadata(hub: RegionalHubData, locale: Locale) {
  const title =
    locale === "en" ? hub.seoTitle : hub.localizedMeta[locale].title
  const description =
    locale === "en" ? hub.seoDescription : hub.localizedMeta[locale].description

  return localizedMetadata(locale, title, description, hub.path, hub.photo.src)
}

export interface DirectoryHubSummary {
  slug: string
  path: string
  name: string
  region: string
  focus: string
}

export const ALL_INDIA_REGIONAL_DIRECTORY: DirectoryHubSummary[] = [
  {
    slug: "kolkata",
    path: "/ai-automation-company-kolkata",
    name: "Kolkata (HQ)",
    region: "East India · Salt Lake Sector V",
    focus: "Bengali/Hindi/EN Voice AI, Clinics, Real Estate & Tally",
  },
  ...REGIONAL_HUB_LIST.map((hub) => ({
    slug: hub.slug,
    path: hub.path,
    name: hub.name,
    region: `${hub.macroRegion} · ${hub.stateOrRegion}`,
    focus: hub.sectors
      .slice(0, 2)
      .map((s) => s.sector.split("&")[0]?.trim())
      .join(" · "),
  })),
]
