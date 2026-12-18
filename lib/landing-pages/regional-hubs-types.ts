import type { Locale } from "@/i18n/routing"
import type { FAQ } from "@/lib/site"

export interface RegionalSector {
  zone: string
  sector: string
  workloadCut: string
  summary: string
  integrations: string
}

export interface RegionalTranscriptLine {
  speaker: "Customer" | "Business"
  text: string
  time: string
}

export interface RegionalDemoLanguage {
  code: string
  label: string
  lines: RegionalTranscriptLine[]
}

export interface RegionalDemoScenario {
  tabLabel: string
  businessName: string
  avatarInitials: string
  avatarBg: string
  languages: RegionalDemoLanguage[]
}

export interface RegionalTldrBullet {
  metric: string
  detail: string
}

export interface RegionalHubData {
  slug: string
  path: string
  name: string
  stateOrRegion: string
  macroRegion: "East India" | "West India" | "North India" | "South India"
  corridorTag: string
  h1: string
  seoTitle: string
  seoDescription: string
  localizedMeta: Record<Exclude<Locale, "en">, { title: string; description: string }>
  blufParagraph: string
  metricsBar: { value: string; label: string }[]
  photo: {
    src: string
    alt: string
    caption: string
  }
  demoScenarios: [RegionalDemoScenario, RegionalDemoScenario]
  tldrHeading: string
  tldrSummary: string
  tldrBullets: RegionalTldrBullet[]
  sectorsHeading: string
  sectorsIntro: string
  sectors: RegionalSector[]
  deliveryBadge: string
  deliveryHeading: string
  deliveryBody: string
  deliveryHighlights: string[]
  roiHeading: string
  roiBody: string
  comparisonHeading: string
  comparisonDescription: string
  faqHeading: string
  faqs: FAQ[]
  areaServed: string[]
  nearbySlugs: string[]
  isHybridOnSite?: boolean
}
