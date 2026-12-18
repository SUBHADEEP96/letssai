import { Link } from "@/i18n/navigation"
import { services, industries } from "@/lib/site"
import Image from "next/image"
import footerLogo from "@/public/media/letssai-logo-footer.svg"
import footerWatermarkLogo from "@/public/media/letssai_logo_footer.png"
import { getTranslations } from "next-intl/server"
import { AISummaryLinks } from "@/components/site/AISummaryLinks"
import {
  FileText,
  InstagramLogo,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr"

export async function Footer() {
  const t = await getTranslations()
  return (
    <footer className="overflow-hidden rounded-t-[2.25rem] bg-emerald-950 text-white sm:rounded-t-[3.25rem] lg:rounded-t-[4.25rem]">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:pt-16 sm:pb-14 lg:px-8 lg:pt-18 lg:pb-12">
        {/* Top Navigation Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              aria-label="LetssAI home"
              className="inline-flex focus-visible:outline-2"
            >
              <Image
                src={footerLogo}
                alt="LetssAI logo"
                sizes="160px"
                className="h-auto w-40 object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-emerald-50/75">
              {t("footer.tagline")}
            </p>
            <AISummaryLinks />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-emerald-200/80 uppercase">
              {t("nav.services")}
            </h3>
            <div className="mt-4 grid gap-2.5">
              {services.map((service) => (
                <Link
                  className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                  href={service.href}
                  key={service.slug}
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-emerald-200/80 uppercase">
              {t("nav.industries")}
            </h3>
            <div className="mt-4 grid gap-2.5">
              {industries.map((industry) => (
                <Link
                  className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                  href={industry.href}
                  key={industry.slug}
                >
                  {industry.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-emerald-200/80 uppercase">
              {t("footer.company")}
            </h3>
            <div className="mt-4 grid gap-2.5">
              <Link
                className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                href="/why-letssai"
              >
                {t("nav.why")}
              </Link>
              <Link
                className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                href="/ai-information"
              >
                AI Information
              </Link>
              <a
                className="inline-flex items-center gap-1.5 text-sm text-emerald-50/80 transition-colors hover:text-white"
                href="/llms.txt"
              >
                <FileText
                  size={15}
                  weight="regular"
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span>llms.txt</span>
              </a>
              <Link
                className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                href="/contact"
              >
                {t("nav.contact")}
              </Link>
              <Link
                className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                href="/blog"
              >
                Blog
              </Link>
              <Link
                className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                href="/privacy-policy"
              >
                {t("footer.privacyPolicy")}
              </Link>
              <Link
                className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                href="/terms-and-conditions"
              >
                {t("footer.termsAndConditions")}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Utility Row: Social links + copyright (left on mobile, right on desktop) */}
        <div className="mt-12 flex flex-col items-start gap-4 border-t border-white/10 pt-8 lg:mt-16 lg:items-end">
          <div
            className="flex items-center gap-3 lg:justify-end"
            aria-label="LetssAI social links"
          >
            <a
              href="https://www.instagram.com/letss_ai/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow LetssAI on Instagram"
              title="Instagram"
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition-colors hover:border-white/40 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <InstagramLogo size={20} weight="regular" aria-hidden="true" />
            </a>
            <a
              href="https://www.youtube.com/@LetssAI"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Subscribe to LetssAI on YouTube"
              title="YouTube"
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition-colors hover:border-white/40 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <YoutubeLogo size={20} weight="regular" aria-hidden="true" />
            </a>
          </div>
          <p className="text-left text-xs text-emerald-200 sm:text-sm lg:text-right">
            {new Date().getFullYear()} © Copyright LetssAI Co.
          </p>
        </div>

        {/* Giant Full-Width Subtle Brand Watermark Logo */}
        <div className="mt-8 sm:mt-10 lg:mt-12">
          <Image
            src={footerWatermarkLogo}
            alt="LetssAI brand wordmark"
            sizes="(min-width: 1280px) 1216px, 95vw"
            style={{ opacity: 0.16 }}
            className="pointer-events-none mx-auto h-auto w-full object-contain opacity-15 select-none"
          />
        </div>
      </div>
    </footer>
  )
}
