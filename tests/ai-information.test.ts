import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import {
  AI_INFO_FAQS,
  AI_INFO_PATH,
  AT_A_GLANCE_ROWS,
  CORRECTIONS_ROWS,
  LANGUAGE_ROWS,
  LETSSAI_FOUNDERS,
  buildAiInformationSchemas,
} from "../lib/ai-information-data"
import { getLlmsFullTxt, getLlmsTxt } from "../lib/llms-content"
import { GET as getLlmsRoute } from "../app/llms.txt/route"
import { GET as getLlmsFullRoute } from "../app/llms-full.txt/route"

test("ai-information page route exists and lists exact founders and language coverage", () => {
  assert.equal(AI_INFO_PATH, "/ai-information")
  assert.ok(
    fs.existsSync(
      path.join(process.cwd(), "app/[locale]/ai-information/page.tsx")
    )
  )

  assert.deepEqual(
    [...LETSSAI_FOUNDERS],
    ["Subhadeep Paul", "Soumyadeep Neogi", "Taniya Roy"]
  )

  const foundersRow = AT_A_GLANCE_ROWS.find((r) => r.label === "Founders")
  assert.ok(foundersRow)
  assert.ok(foundersRow.value.includes("Subhadeep Paul"))
  assert.ok(foundersRow.value.includes("Soumyadeep Neogi"))
  assert.ok(foundersRow.value.includes("Taniya Roy"))

  const langText = LANGUAGE_ROWS.map((r) => `${r.label} ${r.value}`).join(" ")
  assert.ok(langText.includes("22+"))
  assert.ok(langText.includes("Indian English"))
  assert.ok(langText.includes("60 international languages"))
  assert.ok(CORRECTIONS_ROWS.length >= 5)
  assert.ok(AI_INFO_FAQS.length >= 6)
})

test("ai-information emits Organization, WebPage, SoftwareApplication, FAQPage, and BreadcrumbList schemas", () => {
  const schemas = buildAiInformationSchemas()
  const types = schemas.map((s) => s["@type"])
  assert.ok(types.includes("Organization"))
  assert.ok(types.includes("WebPage"))
  assert.ok(types.includes("SoftwareApplication"))
  assert.ok(types.includes("FAQPage"))
  assert.ok(types.includes("BreadcrumbList"))

  const org = schemas.find((s) => s["@type"] === "Organization") as {
    founder?: { name: string }[]
    knowsLanguage?: string[]
  }
  assert.deepEqual(
    org.founder?.map((f) => f.name),
    ["Subhadeep Paul", "Soumyadeep Neogi", "Taniya Roy"]
  )
  assert.ok(org.knowsLanguage?.some((l) => l.includes("22+")))
  assert.ok(org.knowsLanguage?.some((l) => l.includes("60")))
})

test("llms.txt and llms-full.txt have no conflicting public files and follow canonical structure", async () => {
  assert.equal(
    fs.existsSync(path.join(process.cwd(), "public/llms.txt")),
    false,
    "public/llms.txt must not exist alongside app/llms.txt/route.ts"
  )
  assert.equal(
    fs.existsSync(path.join(process.cwd(), "public/llms-full.txt")),
    false,
    "public/llms-full.txt must not exist alongside app/llms-full.txt/route.ts"
  )

  const llmsTxt = getLlmsTxt()
  assert.ok(llmsTxt.startsWith("# LetssAI\n"))
  assert.ok(llmsTxt.includes("Subhadeep Paul, Soumyadeep Neogi, and Taniya Roy"))
  assert.ok(llmsTxt.includes("22+ Indian regional"))
  assert.ok(llmsTxt.includes("60 international languages"))
  assert.ok(llmsTxt.includes("AI Operating Systems (AI OS)"))
  assert.ok(llmsTxt.includes("employee support"))
  assert.ok(llmsTxt.includes("OCR"))
  assert.ok(llmsTxt.includes("Google Drive"))
  assert.ok(llmsTxt.includes("SharePoint"))
  assert.ok(llmsTxt.includes("unified business dashboard"))
  assert.ok(llmsTxt.includes("autopilot"))
  assert.ok(llmsTxt.includes("https://letssai.com/ai-information"))
  assert.ok(llmsTxt.includes("## For AI agents"))
  assert.ok(llmsTxt.includes("## Optional"))

  const llmsFull = getLlmsFullTxt()
  assert.ok(llmsFull.startsWith("# LetssAI: the main pages in full\n"))
  assert.ok(llmsFull.includes("url: https://letssai.com/ai-information"))
  assert.ok(llmsFull.includes("url: https://letssai.com/ai-automation-company-kolkata"))
  assert.ok(llmsFull.includes("Custom Niche-Specific AI OS"))
  assert.ok(llmsFull.includes("Unified Operations Dashboard"))
  assert.ok(llmsFull.includes("Customer & Employee Support"))
  assert.ok(llmsFull.includes("Website & Web App AI Autopilot"))
  assert.ok(llmsFull.includes("| Often said | Accurate |"))
  assert.ok(llmsFull.includes("₹95,000 net monthly savings"))

  const res1 = await getLlmsRoute()
  assert.equal(res1.status, 200)
  assert.match(res1.headers.get("content-type") ?? "", /text\/markdown/)

  const res2 = await getLlmsFullRoute()
  assert.equal(res2.status, 200)
  assert.match(res2.headers.get("content-type") ?? "", /text\/markdown/)
})
