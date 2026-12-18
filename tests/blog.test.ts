import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { locales } from "../i18n/routing"
import {
  AXO_ARTICLE,
  BLOG_INDEX_CARDS,
  BLOG_INDEX_META,
  BLOG_POSTS,
  BLOG_RESOURCE_ROWS,
  getBlogPostBySlug,
} from "../lib/blog-data"

test("blog routes, AXO cover image, and Sanity blogPost schema exist", () => {
  const requiredPaths = [
    "app/[locale]/blog/page.tsx",
    "app/[locale]/blog/[slug]/page.tsx",
    "components/blog/BlogPostSidebar.tsx",
    "sanity/schemaTypes/documents/blogPost.ts",
    "public/media/blog/axo-guide-2027.jpg",
  ]

  for (const rel of requiredPaths) {
    const full = path.join(process.cwd(), rel)
    assert.ok(fs.existsSync(full), `Expected required blog file to exist: ${rel}`)
  }
})

test("AXO flagship article includes comparison table, checklist, FAQs, and all 5 locale metadata entries", () => {
  const resolved = getBlogPostBySlug("what-is-agent-experience-optimization-axo")
  assert.ok(resolved, "AXO article must resolve by slug")
  assert.equal(resolved.slug, AXO_ARTICLE.slug)
  assert.ok(BLOG_POSTS.length >= 1)

  // Comparison table covers SEO, AEO, GEO, LLMO, and AXO
  const tableSection = resolved.sections.find((s) => s.comparisonTable)
  assert.ok(tableSection?.comparisonTable, "AXO article must contain a structured comparison table")
  assert.ok(tableSection.comparisonTable.rows.length >= 5)

  // 10-point audit checklist
  const checklistSection = resolved.sections.find((s) => s.checklist)
  assert.equal(checklistSection?.checklist?.length, 10)

  // FAQs for FAQPage schema
  assert.ok(resolved.faqs.length >= 6)

  // All 5 locales have distinct metadata
  for (const locale of locales) {
    assert.ok(BLOG_INDEX_META[locale].title.length > 10)
    assert.ok(BLOG_INDEX_META[locale].description.length > 20)
    assert.ok(resolved.metaTitle[locale].length > 10)
    assert.ok(resolved.metaDescription[locale].length > 20)
  }

  // Parent blog index cards and resource rows populated
  assert.ok(BLOG_INDEX_CARDS.length >= 6)
  assert.ok(BLOG_RESOURCE_ROWS.length >= 4)
})
