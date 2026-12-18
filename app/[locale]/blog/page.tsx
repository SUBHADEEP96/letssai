import Image from "next/image"
import { setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { Link } from "@/i18n/navigation"
import { JsonLd } from "@/components/seo/JsonLd"
import { localizedMetadata } from "@/lib/i18n-seo"
import { absoluteUrl, breadcrumbsSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import {
  AXO_ARTICLE,
  BLOG_INDEX_CARDS,
  BLOG_INDEX_META,
  BLOG_RESOURCE_ROWS,
} from "@/lib/blog-data"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const meta = BLOG_INDEX_META[locale] ?? BLOG_INDEX_META.en
  return localizedMetadata(
    locale,
    meta.title,
    meta.description,
    "/blog",
    AXO_ARTICLE.coverImage
  )
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "The LetssAI Blog",
    url: absoluteUrl("/blog"),
    description: BLOG_INDEX_META.en.description,
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    blogPost: [
      {
        "@type": "BlogPosting",
        headline: AXO_ARTICLE.title,
        url: absoluteUrl(`/blog/${AXO_ARTICLE.slug}`),
        datePublished: AXO_ARTICLE.publishedAt,
        author: {
          "@type": "Person",
          name: AXO_ARTICLE.author.name,
        },
        image: absoluteUrl(AXO_ARTICLE.coverImage),
      },
    ],
  }

  const crumbs = breadcrumbsSchema([
    { name: "Home", url: absoluteUrl("/") },
    { name: "Blog", url: absoluteUrl("/blog") },
  ])

  return (
    <>
      <JsonLd data={blogSchema} />
      <JsonLd data={crumbs} />

      <div className="bg-white text-[#141413]">
        {/* Section 1: Editorial Header + Featured Article Spotlight (White Surface) */}
        <section className="mx-auto max-w-7xl px-5 pt-10 pb-14 sm:px-6 md:px-10 md:pt-14 md:pb-18">
          <header className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#0f5132] uppercase">
              THE LETSSAI BLOG
            </p>
            <h1 className="mt-3 font-editorial text-4xl leading-[1.12] font-light tracking-[-0.02em] text-[#052e16] sm:text-5xl">
              Applied AI, AXO &amp; business transformation
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#57534e]">
              Field-tested blueprints, Agent Experience Optimization (AXO)
              playbooks, and operational ROI guides written by the engineers
              building custom AI systems for businesses across Kolkata, India,
              and global markets.
            </p>
          </header>

          {/* Featured Flagship Article Spotlight (50% / 1fr Split) */}
          <article className="mt-10 grid gap-8 md:mt-12 md:grid-cols-[50%_1fr] md:items-center md:gap-10 lg:gap-12">
            <Link
              href={`/blog/${AXO_ARTICLE.slug}`}
              className="group block overflow-hidden rounded-lg border border-[#e5e2dc] bg-[#faf9f6]"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src={AXO_ARTICLE.coverImage}
                  alt={AXO_ARTICLE.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </Link>

            <div className="flex flex-col gap-4 sm:gap-5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-[0.12em] text-[#0f5132] uppercase">
                <span>{AXO_ARTICLE.eyebrow}</span>
                <span aria-hidden="true" className="text-[#c5c0b7]">
                  ·
                </span>
                <span className="text-[#57534e]">{AXO_ARTICLE.readTime}</span>
              </div>

              <h2 className="font-editorial text-3xl leading-[1.16] font-light tracking-[-0.02em] text-[#052e16] sm:text-4xl">
                <Link
                  href={`/blog/${AXO_ARTICLE.slug}`}
                  className="transition-colors hover:text-[#016630]"
                >
                  {AXO_ARTICLE.title}
                </Link>
              </h2>

              <p className="text-base leading-relaxed text-[#57534e]">
                {AXO_ARTICLE.excerpt}
              </p>

              <Link
                href={`/blog/${AXO_ARTICLE.slug}`}
                className="mt-1 inline-flex w-fit items-center gap-2 rounded-md border border-[#d6d3cd] bg-white px-6 py-2.5 text-sm font-medium text-[#052e16] transition-colors hover:border-[#016630] hover:bg-[#016630] hover:text-white"
              >
                <span>Read flagship guide</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </section>

        {/* Section 2: Main Articles & Field Guides Grid (Cream Surface) */}
        <section className="bg-[#f7f8f4] py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-10">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-medium tracking-[0.14em] text-[#0f5132] uppercase">
                LATEST INSIGHTS &amp; PLAYBOOKS
              </p>
              <h2 className="font-editorial text-3xl leading-[1.14] font-light tracking-[-0.02em] text-[#052e16] sm:text-4xl lg:text-[2.65rem]">
                Ideas shaping AI-ready businesses in 2027
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {BLOG_INDEX_CARDS.map((card) => (
                <article
                  key={card.href}
                  className="group relative flex flex-col rounded-lg border border-[#e8e5de] bg-white p-5 transition-shadow duration-300 hover:shadow-[0_14px_34px_-18px_rgba(5,46,22,0.35)] md:p-6"
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-[#faf9f6]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#57534e]">
                    <span className="font-medium text-[#0f5132]">
                      {card.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{card.date}</span>
                  </div>

                  <h3 className="mt-3 font-editorial text-[1.35rem] leading-[1.26] font-light text-[#141413]">
                    <Link
                      href={card.href}
                      className="after:absolute after:inset-0 transition-colors group-hover:text-[#016630]"
                    >
                      {card.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#57534e]">
                    {card.excerpt}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-[#0f5132] transition-colors group-hover:text-[#052e16]">
                    <span>{card.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Compact Horizontal Resource & Tools Rows (Cream Surface) */}
        <section className="bg-[#f7f8f4] pt-4 pb-20 md:pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-10">
            <h2 className="text-xs font-medium tracking-[0.14em] text-[#0f5132] uppercase">
              INTERACTIVE TOOLS &amp; CANONICAL RESOURCES
            </h2>

            <div className="mt-8">
              {BLOG_RESOURCE_ROWS.map((row) => {
                const actionButtonClass =
                  "inline-flex w-fit items-center justify-center rounded-full bg-[#052e16] px-6 py-2.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#016630]"

                return (
                  <article
                    key={row.href}
                    className="grid gap-5 border-t border-[#e2dfd7] py-7 md:grid-cols-[17.5rem_1fr_auto] md:items-center md:gap-10"
                  >
                    <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-[#e5e2dc] bg-[#eceae3]">
                      <Image
                        src={row.image}
                        alt={row.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 280px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex max-w-2xl flex-col gap-2.5">
                      <p className="font-mono-tabular text-xs font-medium tracking-[0.1em] text-[#57534e] uppercase">
                        {row.tag}
                      </p>
                      <h3 className="font-editorial text-2xl leading-[1.25] font-light text-[#141413]">
                        {row.isExternal ? (
                          <a
                            href={row.href}
                            className="transition-colors hover:text-[#016630]"
                          >
                            {row.title}
                          </a>
                        ) : (
                          <Link
                            href={row.href}
                            className="transition-colors hover:text-[#016630]"
                          >
                            {row.title}
                          </Link>
                        )}
                      </h3>
                    </div>

                    {row.isExternal ? (
                      <a href={row.href} className={actionButtonClass}>
                        {row.ctaLabel}
                      </a>
                    ) : (
                      <Link href={row.href} className={actionButtonClass}>
                        {row.ctaLabel}
                      </Link>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
