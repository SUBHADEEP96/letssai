import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { getAiCatalog } from "../lib/ai-catalog"
import { GET as getAiCatalogRoute } from "../app/.well-known/ai-catalog.json/route"
import { GET as getArdRoute } from "../app/.well-known/ard.json/route"
import {
  getLetssAIIndustriesSummary,
  getLetssAIServicesSummary,
  webmcpToolSpecs,
} from "../lib/webmcp-tools"

const ROOT_KEYS = new Set(["specVersion", "host", "entries"])
const HOST_KEYS = new Set([
  "displayName",
  "identifier",
  "documentationUrl",
  "logoUrl",
])
const URN_AIR_PATTERN = /^urn:air:letssai\.com:[a-z0-9-]+:[a-z0-9-]+$/

test("ai-catalog.json conforms strictly to ARC/ARD 1.0 schema", () => {
  const catalog = getAiCatalog()

  assert.equal(catalog.specVersion, "1.0")
  for (const key of Object.keys(catalog)) {
    assert.ok(ROOT_KEYS.has(key), `Unexpected root key: ${key}`)
  }

  assert.ok(catalog.host.displayName.length > 0)
  for (const key of Object.keys(catalog.host)) {
    assert.ok(HOST_KEYS.has(key), `Unexpected host key: ${key}`)
  }

  assert.ok(Array.isArray(catalog.entries) && catalog.entries.length >= 3)
  const seenIds = new Set<string>()
  for (const entry of catalog.entries) {
    assert.match(entry.identifier, URN_AIR_PATTERN)
    assert.ok(!seenIds.has(entry.identifier), `Duplicate identifier: ${entry.identifier}`)
    seenIds.add(entry.identifier)
    assert.ok(entry.displayName.length > 0)
    assert.match(entry.type, /^[a-z0-9.+-]+\/[a-z0-9.+-]+$/)
    assert.ok(entry.url.startsWith("https://letssai.com/"))
    assert.equal("data" in entry, false, "Entry must define url OR data, never both")
    assert.ok(entry.representativeQueries.length >= 2)
  }
})

test("well-known ai-catalog.json and ard.json endpoints serve valid JSON with CORS", async () => {
  for (const handler of [getAiCatalogRoute, getArdRoute]) {
    const res = handler()
    assert.equal(res.status, 200)
    assert.equal(res.headers.get("access-control-allow-origin"), "*")
    assert.match(res.headers.get("content-type") ?? "", /application\/json/)
    const json = await res.json()
    assert.equal(json.specVersion, "1.0")
    assert.ok(Array.isArray(json.entries) && json.entries.length >= 3)
  }
})

test("WebMCP tool schemas are valid, unique, and within Lighthouse limits", () => {
  assert.ok(webmcpToolSpecs.length > 0 && webmcpToolSpecs.length <= 40)
  const seenNames = new Set<string>()

  for (const tool of webmcpToolSpecs) {
    assert.match(tool.name, /^[a-z][a-z0-9_]*$/)
    assert.ok(!seenNames.has(tool.name), `Duplicate tool name: ${tool.name}`)
    seenNames.add(tool.name)
    assert.ok(tool.description.length >= 20)
    assert.equal(tool.inputSchema.type, "object")
    assert.equal(tool.inputSchema.additionalProperties, false)
    assert.equal(typeof tool.inputSchema.properties, "object")

    for (const req of tool.inputSchema.required ?? []) {
      assert.ok(
        req in tool.inputSchema.properties,
        `Required prop "${req}" missing in ${tool.name}.inputSchema.properties`
      )
    }
  }

  assert.equal(getLetssAIServicesSummary().services.length, 5)
  assert.equal(getLetssAIIndustriesSummary().industries.length, 6)
})

test("Accessibility tree and WebMCP form markup checks pass statically", () => {
  const textAnimate = fs.readFileSync(
    path.join(process.cwd(), "components/magicui/text-animate.tsx"),
    "utf8"
  )
  assert.equal(
    textAnimate.includes("aria-label={accessible"),
    false,
    "TextAnimate must not put aria-label on <p> elements"
  )
  assert.ok(
    textAnimate.includes('className="sr-only"'),
    "TextAnimate should expose accessible text via sr-only span"
  )

  const supportSuite = fs.readFileSync(
    path.join(process.cwd(), "components/sections/AgenticSupportSuite.tsx"),
    "utf8"
  )
  assert.ok(
    supportSuite.includes('aria-label="Search messages, contacts, and orders"'),
    "Inbox search preview input must have an aria-label"
  )
  assert.ok(
    supportSuite.includes('aria-label="Message reply preview"'),
    "Inbox reply preview input must have an aria-label"
  )

  const contactForm = fs.readFileSync(
    path.join(process.cwd(), "app/[locale]/contact/ContactForm.tsx"),
    "utf8"
  )
  assert.ok(contactForm.includes('toolname="submit_letssai_contact_inquiry"'))
  assert.ok(contactForm.includes("tooldescription="))
  assert.ok(contactForm.includes("toolparamdescription="))
})
