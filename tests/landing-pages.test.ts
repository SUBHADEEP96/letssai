import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import {
  DEFAULT_COST_SAVINGS_INPUT,
  READINESS_QUESTIONS,
  calculateCostSavings,
  calculateReadinessScore,
  formatINR,
} from "../lib/landing-pages/calculators"
import { buildLandingSchemas } from "../lib/landing-pages/schemas"
import {
  REGIONAL_HUB_LIST,
  getRegionalHubMetadata,
} from "../lib/landing-pages/regional-hubs"
import { locales } from "../i18n/routing"

test("CostSavingsCalculator default scenario matches exact specification (₹95,000/mo, ₹11,40,000/yr, 19.0%)", () => {
  const result = calculateCostSavings(DEFAULT_COST_SAVINGS_INPUT)
  assert.equal(result.automatableSpend, 300_000)
  assert.equal(result.grossMonthlySavings, 120_000)
  assert.equal(result.netMonthlySavings, 95_000)
  assert.equal(result.netAnnualSavings, 1_140_000)
  assert.equal(result.overallReductionPercent, 19.0)

  assert.equal(formatINR(500_000), "₹5,00,000")
  assert.equal(formatINR(result.netMonthlySavings), "₹95,000")
  assert.equal(formatINR(result.netAnnualSavings), "₹11,40,000")
  assert.equal(formatINR(5_000_000), "₹50,00,000")
  assert.equal(formatINR(-15_000), "-₹15,000")
})

test("ReadinessAssessment calculates 0-100 scores and all 4 maturity tiers accurately", () => {
  assert.equal(READINESS_QUESTIONS.length, 8)

  const lowAnswers = Object.fromEntries(READINESS_QUESTIONS.map((q) => [q.id, 0]))
  const lowRes = calculateReadinessScore(lowAnswers)
  assert.equal(lowRes.tier, "Siloed")
  assert.ok(lowRes.totalScore < 35)

  const midAnswers = Object.fromEntries(READINESS_QUESTIONS.map((q) => [q.id, 1]))
  const midRes = calculateReadinessScore(midAnswers)
  assert.equal(midRes.tier, "Assisted")
  assert.ok(midRes.totalScore >= 35 && midRes.totalScore < 60)

  const connAnswers = Object.fromEntries(READINESS_QUESTIONS.map((q) => [q.id, 2]))
  const connRes = calculateReadinessScore(connAnswers)
  assert.equal(connRes.tier, "Connected")
  assert.ok(connRes.totalScore >= 60 && connRes.totalScore < 83)

  const topAnswers = Object.fromEntries(READINESS_QUESTIONS.map((q) => [q.id, 3]))
  const topRes = calculateReadinessScore(topAnswers)
  assert.equal(topRes.tier, "Agentic")
  assert.equal(topRes.totalScore, 100)
  assert.equal(topRes.pillarScores.data, 100)
  assert.equal(topRes.pillarScores.process, 100)
  assert.equal(topRes.pillarScores.integration, 100)
  assert.equal(topRes.pillarScores.governance, 100)
})

test("Landing page JSON-LD schemas emit Organization, Service, FAQPage, and LocalBusiness for Kolkata", () => {
  const schemas = buildLandingSchemas({
    path: "/ai-automation-company-kolkata",
    serviceName: "AI Automation & Transformation Company in Kolkata",
    serviceDescription: "Kolkata AI automation services",
    areaServed: ["Kolkata", "West Bengal"],
    faqs: [{ question: "Test Q?", answer: "Test A." }],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Kolkata", path: "/ai-automation-company-kolkata" },
    ],
    includeLocalBusiness: "kolkata",
  })

  const types = schemas.map((s) => s["@type"])
  assert.ok(types.includes("Organization"))
  assert.ok(types.includes("Service"))
  assert.ok(types.includes("FAQPage"))
  assert.ok(types.includes("BreadcrumbList"))
  assert.ok(types.includes("LocalBusiness"))
})

test("All 5 editorial photographs and 7 landing/tool routes exist", () => {
  const expectedAssets = [
    "public/media/landing-pages/ai-automation-company-kolkata.png",
    "public/media/landing-pages/ai-automation-company-india.png",
    "public/media/landing-pages/ai-transformation-eastern-india.png",
    "public/media/landing-pages/ai-readiness-guide-2027.png",
    "public/media/landing-pages/reduce-business-operating-costs-ai-2027.png",
  ]
  for (const asset of expectedAssets) {
    assert.ok(fs.existsSync(path.join(process.cwd(), asset)), `Missing asset: ${asset}`)
  }

  const expectedPages = [
    "app/[locale]/ai-automation-company-kolkata/page.tsx",
    "app/[locale]/ai-automation-company-india/page.tsx",
    "app/[locale]/ai-transformation-eastern-india/page.tsx",
    "app/[locale]/ai-readiness-guide-2027/page.tsx",
    "app/[locale]/reduce-business-operating-costs-ai-2027/page.tsx",
    "app/[locale]/tools/ai-readiness-assessment/page.tsx",
    "app/[locale]/tools/ai-cost-savings-calculator/page.tsx",
  ]
  for (const page of expectedPages) {
    assert.ok(fs.existsSync(path.join(process.cwd(), page)), `Missing page: ${page}`)
  }
})

test("All 14 India regional landing pages exist with unique metadata, English-first WhatsApp demos, FAQs, and JSON-LD schemas", () => {
  assert.equal(REGIONAL_HUB_LIST.length, 14)

  const seenPaths = new Set<string>()
  for (const hub of REGIONAL_HUB_LIST) {
    assert.ok(!seenPaths.has(hub.path), `Duplicate regional path: ${hub.path}`)
    seenPaths.add(hub.path)

    const routeFile = path.join(
      process.cwd(),
      "app",
      "[locale]",
      hub.path.replace(/^\//, ""),
      "page.tsx"
    )
    assert.ok(fs.existsSync(routeFile), `Missing route file for ${hub.slug}: ${routeFile}`)

    assert.equal(hub.sectors.length, 4, `${hub.slug} must have 4 local sector cards`)
    assert.ok(hub.faqs.length >= 5, `${hub.slug} must have at least 5 local FAQs`)

    // Every demo scenario defaults to English first
    for (const scenario of hub.demoScenarios) {
      assert.equal(
        scenario.languages[0]?.code,
        "en",
        `${hub.slug} demo "${scenario.tabLabel}" must default to English first`
      )
      assert.ok(scenario.languages.length >= 2, `${hub.slug} must include a local language toggle`)
    }

    // Distinct localized metadata across all 5 locales
    const enMeta = getRegionalHubMetadata(hub, "en")
    for (const locale of locales) {
      const meta = getRegionalHubMetadata(hub, locale)
      assert.ok(String(meta.title).length > 15)
      assert.ok(String(meta.description).length > 40)
      if (locale !== "en") {
        assert.notEqual(meta.title, enMeta.title, `${hub.slug} ${locale} title must be localized`)
      }
    }

    // Emits Organization, Service, ProfessionalService, FAQPage, BreadcrumbList
    const schemas = buildLandingSchemas({
      path: hub.path,
      serviceName: hub.h1,
      serviceDescription: hub.seoDescription,
      areaServed: hub.areaServed,
      faqs: hub.faqs,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: hub.h1, path: hub.path },
      ],
      regionalService: {
        slug: hub.slug,
        name: hub.name,
        image: hub.photo.src,
        areaServed: hub.areaServed,
      },
    })
    const types = schemas.map((s) => s["@type"])
    assert.ok(types.includes("Organization"))
    assert.ok(types.includes("Service"))
    assert.ok(types.includes("ProfessionalService"))
    assert.ok(types.includes("FAQPage"))
    assert.ok(types.includes("BreadcrumbList"))
  }
})
