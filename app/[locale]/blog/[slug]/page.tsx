import Image from "next/image"
import { notFound } from "next/navigation"
import { setRequestLocale } from "next-intl/server"
import {
  ArrowRight,
  CalendarBlank,
  CheckCircle,
  Clock,
  MapPin,
} from "@phosphor-icons/react/dist/ssr"
import type { Locale } from "@/i18n/routing"
import { Link } from "@/i18n/navigation"
import { JsonLd } from "@/components/seo/JsonLd"
import { RainbowButton } from "@/components/ui/rainbow-button"
import {
  BlogPostSidebar,
  type TocItem,
} from "@/components/blog/BlogPostSidebar"
import { localizedMetadata } from "@/lib/i18n-seo"
import { absoluteUrl, breadcrumbsSchema, faqSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-data"

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}) {
  const { locale, slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) return {}

  const title = post.metaTitle[locale] ?? post.metaTitle.en
  const description = post.metaDescription[locale] ?? post.metaDescription.en

  const base = localizedMetadata(
    locale,
    title,
    description,
    `/blog/${post.slug}`,
    post.coverImage
  )

  return {
    ...base,
    keywords: post.keywords,
    authors: [{ name: post.author.name }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const post = getBlogPostBySlug(slug)
  if (!post) notFound()

  const articleUrl = absoluteUrl(`/blog/${post.slug}`)

  const tocItems: TocItem[] = [
    ...post.sections.map((section) => ({
      id: section.id,
      label: section.tocLabel,
    })),
    {
      id: "axo-faq",
      label: "Frequently Asked Questions",
    },
  ]

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription.en,
    image: [absoluteUrl(post.coverImage)],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: locale,
    wordCount: post.wordCount,
    keywords: post.keywords.join(", "),
    articleSection: post.category,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
      worksFor: {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
      },
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/media/letssai_logo.png"),
      },
    },
    about: [
      { "@type": "Thing", name: "Agent Experience Optimization (AXO)" },
      { "@type": "Thing", name: "Search Engine Optimization (SEO)" },
      { "@type": "Thing", name: "Answer Engine Optimization (AEO)" },
      { "@type": "Thing", name: "Generative Engine Optimization (GEO)" },
      { "@type": "Thing", name: "Large Language Model Optimization (LLMO)" },
      { "@type": "Thing", name: "AI Transformation" },
    ],
  }

  const crumbs = breadcrumbsSchema([
    { name: "Home", url: absoluteUrl("/") },
    { name: "Blog", url: absoluteUrl("/blog") },
    { name: post.shortTitle, url: articleUrl },
  ])

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema(post.faqs)} />
      <JsonLd data={crumbs} />

      <div className="bg-[#faf9f6] text-[#141413]">
        {/* Top Breadcrumb Bar */}
        <div className="border-b border-[#e8e5de] bg-white">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs text-[#57534e] sm:px-6 lg:px-8"
          >
            <Link href="/" className="transition hover:text-[#016630]">
              Home
            </Link>
            <span aria-hidden="true" className="text-[#c5c0b7]">
              /
            </span>
            <Link href="/blog" className="transition hover:text-[#016630]">
              Blog
            </Link>
            <span aria-hidden="true" className="text-[#c5c0b7]">
              /
            </span>
            <span className="font-medium text-[#141413]">
              {post.shortTitle}
            </span>
          </nav>
        </div>

        {/* Main Two-Column Editorial Layout (Article + Sticky Sidebar) */}
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_316px] xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-12">
            {/* LEFT: Main Long-Form Editorial Article */}
            <article className="min-w-0">
              {/* Article Header */}
              <header>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full border border-emerald-900/15 bg-emerald-50/80 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#0f5132] uppercase">
                    {post.category}
                  </span>
                  <span className="font-mono-tabular text-xs font-medium text-[#b45309]">
                    {post.updatedDisplay}
                  </span>
                </div>

                <h1 className="mt-4 font-editorial text-3xl leading-[1.12] font-normal tracking-[-0.02em] text-[#141413] sm:text-4xl lg:text-[2.7rem]">
                  {post.title}
                </h1>

                {/* Author Byline Bar */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#e5e2dc] py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#052e16] text-xs font-bold text-white">
                      {post.author.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#141413]">
                        {post.author.name}
                      </p>
                      <p className="text-xs text-[#57534e]">
                        {post.author.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#57534e]">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarBlank
                        size={14}
                        weight="regular"
                        aria-hidden="true"
                      />
                      <time dateTime={post.publishedAt}>
                        {post.publishedDisplay}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={14} weight="regular" aria-hidden="true" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>
                </div>
              </header>

              {/* BLUF Direct Definition + Key Takeaways Box */}
              <section
                aria-label="Executive summary"
                className="mt-7 rounded-xl border border-[#e5e2dc] bg-white p-6 shadow-[0_1px_3px_rgba(20,20,19,0.03)] sm:p-7"
              >
                <p className="font-mono-tabular text-[11px] font-bold tracking-[0.14em] text-[#016630] uppercase">
                  Bottom Line Up Front · Key Takeaways
                </p>
                <p className="mt-3 border-l-[3px] border-[#016630] pl-4 text-base leading-relaxed font-medium text-[#141413]">
                  {post.blufDefinition}
                </p>

                <ul className="mt-5 space-y-3">
                  {post.keyTakeaways.map((item) => (
                    <li
                      key={item.lead}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#3a3834]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-2 shrink-0 rounded-full bg-[#b45309]"
                      />
                      <span>
                        <strong className="font-semibold text-[#141413]">
                          {item.lead}
                        </strong>{" "}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Editorial Hero Cover Image */}
              <figure className="mt-7 overflow-hidden rounded-xl border border-[#e5e2dc] bg-white">
                <div className="relative aspect-video w-full">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 840px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-[#ece9e2] px-4 py-2.5 text-xs text-[#57534e]">
                  Agent Experience Optimization (AXO) connects your public web
                  storefront directly to structured data, verified scheduling,
                  and autonomous business execution.
                </figcaption>
              </figure>

              {/* Inline Dark-Emerald Conversion Strip (Reference Structural Element) */}
              <div className="my-8 overflow-hidden rounded-xl bg-[#052e16] px-5 py-5 text-white shadow-[0_12px_30px_-14px_rgba(5,46,22,0.45)] sm:px-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
                      <Image
                        src="/media/letssai-button-icon-white.png"
                        alt="LetssAI mark"
                        width={24}
                        height={24}
                        className="size-6 object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-mono-tabular text-[10px] font-semibold tracking-[0.14em] text-emerald-300 uppercase">
                        {post.inlineBanner.eyebrow}
                      </p>
                      <p className="mt-1 text-base font-semibold leading-snug text-white">
                        {post.inlineBanner.headline}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-100/80">
                        {post.inlineBanner.subcopy}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={post.inlineBanner.ctaHref}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-bold whitespace-nowrap text-[#052e16] transition hover:bg-emerald-50"
                  >
                    <span>{post.inlineBanner.ctaLabel}</span>
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Long-Form Article Sections */}
              <div className="space-y-12">
                {post.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24"
                  >
                    <h2 className="font-editorial text-2xl leading-[1.2] font-normal tracking-[-0.015em] text-[#141413] sm:text-3xl">
                      {section.heading}
                    </h2>

                    {section.paragraphs && (
                      <div className="mt-4 space-y-4 text-[16px] leading-[1.8] text-[#2e2c29]">
                        {section.paragraphs.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    )}

                    {section.bullets && (
                      <ul className="mt-5 space-y-3.5 rounded-xl border border-[#e8e5de] bg-white p-5 sm:p-6">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet.lead}
                            className="flex items-start gap-3 text-[15.5px] leading-[1.7] text-[#2e2c29]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 size-2 shrink-0 rounded-full bg-[#016630]"
                            />
                            <span>
                              <strong className="font-semibold text-[#141413]">
                                {bullet.lead}
                              </strong>{" "}
                              {bullet.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Structured Semantic HTML Comparison Table */}
                    {section.comparisonTable && (
                      <div className="mt-6 overflow-hidden rounded-xl border border-[#e2dfd7] bg-white shadow-[0_1px_3px_rgba(20,20,19,0.03)]">
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <caption className="sr-only">
                              {section.comparisonTable.caption}
                            </caption>
                            <thead>
                              <tr className="border-b border-[#e2dfd7] bg-[#f7f8f4] text-xs font-bold tracking-[0.06em] text-[#141413] uppercase">
                                <th
                                  scope="col"
                                  className="px-4 py-3.5 text-[#57534e]"
                                >
                                  Dimension
                                </th>
                                <th scope="col" className="px-4 py-3.5">
                                  SEO
                                </th>
                                <th scope="col" className="px-4 py-3.5">
                                  AEO
                                </th>
                                <th scope="col" className="px-4 py-3.5">
                                  GEO
                                </th>
                                <th scope="col" className="px-4 py-3.5">
                                  LLMO
                                </th>
                                <th
                                  scope="col"
                                  className="bg-[#052e16] px-4 py-3.5 text-emerald-100"
                                >
                                  AXO (2027)
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#ece9e2]">
                              {section.comparisonTable.rows.map((row) => (
                                <tr
                                  key={row.dimension}
                                  className="align-top transition-colors hover:bg-[#faf9f6]"
                                >
                                  <th
                                    scope="row"
                                    className="px-4 py-3.5 font-semibold text-[#141413]"
                                  >
                                    {row.dimension}
                                  </th>
                                  <td className="px-4 py-3.5 text-[13.5px] leading-relaxed text-[#57534e]">
                                    {row.seo}
                                  </td>
                                  <td className="px-4 py-3.5 text-[13.5px] leading-relaxed text-[#57534e]">
                                    {row.aeo}
                                  </td>
                                  <td className="px-4 py-3.5 text-[13.5px] leading-relaxed text-[#57534e]">
                                    {row.geo}
                                  </td>
                                  <td className="px-4 py-3.5 text-[13.5px] leading-relaxed text-[#57534e]">
                                    {row.llmo}
                                  </td>
                                  <td className="bg-emerald-50/55 px-4 py-3.5 text-[13.5px] leading-relaxed font-medium text-[#052e16]">
                                    {row.axo}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Sub-sections (H3s) */}
                    {section.subBlocks && (
                      <div className="mt-6 space-y-6">
                        {section.subBlocks.map((sub) => (
                          <div key={sub.heading}>
                            <h3 className="text-lg font-bold tracking-tight text-[#141413] sm:text-xl">
                              {sub.heading}
                            </h3>
                            {sub.paragraphs && (
                              <div className="mt-2.5 space-y-3.5 text-[16px] leading-[1.8] text-[#2e2c29]">
                                {sub.paragraphs.map((p, i) => (
                                  <p key={i}>{p}</p>
                                ))}
                              </div>
                            )}
                            {sub.bullets && (
                              <ul className="mt-3.5 space-y-2.5">
                                {sub.bullets.map((b) => (
                                  <li
                                    key={b.lead}
                                    className="flex items-start gap-2.5 text-[15.5px] leading-[1.7] text-[#2e2c29]"
                                  >
                                    <CheckCircle
                                      size={18}
                                      weight="fill"
                                      className="mt-1 shrink-0 text-[#016630]"
                                      aria-hidden="true"
                                    />
                                    <span>
                                      <strong className="font-semibold text-[#141413]">
                                        {b.lead}
                                      </strong>{" "}
                                      {b.text}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 10-Point Numbered AXO Audit Checklist */}
                    {section.checklist && (
                      <ol className="mt-6 grid gap-3.5 sm:grid-cols-2">
                        {section.checklist.map((item) => (
                          <li
                            key={item.step}
                            className="rounded-xl border border-[#e5e2dc] bg-white p-4 sm:p-5"
                          >
                            <span className="font-mono-tabular inline-flex rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-bold text-[#016630]">
                              {item.step}
                            </span>
                            <h3 className="mt-2.5 text-[15px] font-bold leading-snug text-[#141413]">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#57534e]">
                              {item.detail}
                            </p>
                          </li>
                        ))}
                      </ol>
                    )}

                    {/* Strategic Callout Box */}
                    {section.callout && (
                      <aside className="mt-6 rounded-xl border border-emerald-900/15 bg-emerald-50/50 p-5 sm:p-6">
                        <p className="font-mono-tabular text-[11px] font-bold tracking-[0.14em] text-[#0f5132] uppercase">
                          {section.callout.eyebrow}
                        </p>
                        <p className="mt-1.5 font-editorial text-xl leading-snug text-[#052e16]">
                          {section.callout.title}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#2e2c29]">
                          {section.callout.body}
                        </p>
                      </aside>
                    )}
                  </section>
                ))}

                {/* Frequently Asked Questions Accordion (Matches /ai-information FAQ UI) */}
                <section id="axo-faq" className="scroll-mt-24 pt-2">
                  <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#0F5132] uppercase">
                    People Also Ask
                  </p>
                  <h2 className="mt-2.5 font-editorial text-3xl leading-[1.14] font-normal tracking-[-0.02em] text-[#052E16] sm:text-[2.25rem]">
                    Frequently Asked Questions About Agent Experience
                    Optimization (AXO)
                  </h2>

                  <div className="mt-6 divide-y divide-[#E2E6E2] border-y border-[#E2E6E2]">
                    {post.faqs.map((faq, index) => (
                      <details
                        key={faq.question}
                        open={index === 0}
                        className="group py-5"
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-[#052E16] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5132] [&::-webkit-details-marker]:hidden">
                          <span>{faq.question}</span>
                          <svg
                            viewBox="0 0 20 20"
                            className="size-5 shrink-0 text-[#0F5132] transition-transform duration-200 group-open:rotate-45"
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
                        </summary>
                        <p className="mt-3 pr-8 text-sm leading-7 text-[#404040] sm:text-[0.9375rem]">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              </div>

              {/* Author Bio Box */}
              <section
                aria-label="About the author"
                className="mt-12 rounded-xl border border-[#e5e2dc] bg-white p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#052e16] text-sm font-bold text-white">
                    {post.author.initials}
                  </span>
                  <div>
                    <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#016630] uppercase">
                      Written by
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold text-[#141413]">
                      {post.author.name}
                    </h3>
                    <p className="text-xs font-medium text-[#57534e]">
                      {post.author.role}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3a3834]">
                      {post.author.bio}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#57534e]">
                      <MapPin size={14} weight="fill" className="text-[#016630]" aria-hidden="true" />
                      <span>{post.author.location}</span>
                    </p>
                  </div>
                </div>
              </section>

              {/* Final Conversion CTA Card */}
              <section className="mt-10 rounded-2xl border border-emerald-900/15 bg-gradient-to-br from-[#eef9f3] via-white to-[#f7f8f4] p-7 text-center sm:p-9">
                <p className="font-mono-tabular text-xs font-bold tracking-[0.14em] text-[#016630] uppercase">
                  READY FOR 2027?
                </p>
                <h2 className="mx-auto mt-2.5 max-w-2xl font-editorial text-3xl leading-[1.15] text-[#052e16] sm:text-4xl">
                  Turn Agent Experience Optimization into measurable revenue
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#57534e] sm:text-base">
                  Book a free 30-minute discovery call with the LetssAI team.
                  We’ll audit your website’s agent-readiness and identify the
                  safest, highest-ROI AI workflow to launch first.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                  <RainbowButton asChild size="lg">
                    <Link href="/ai-discovery">
                      Book Free 30-Min AI Discovery Call
                    </Link>
                  </RainbowButton>
                  <Link
                    href="/tools/ai-cost-savings-calculator"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#052e16]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#052e16] transition hover:border-[#016630] hover:text-[#016630]"
                  >
                    <span>Calculate AI Cost Savings</span>
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </section>
            </article>

            {/* RIGHT: Sticky Editorial Sidebar */}
            <BlogPostSidebar
              toc={tocItems}
              articleTitle={post.title}
              articleUrl={articleUrl}
              insights={post.sidebarInsights}
            />
          </div>
        </div>
      </div>
    </>
  )
}
