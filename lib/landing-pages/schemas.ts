import { absoluteUrl, breadcrumbsSchema, faqSchema, organizationSchema } from "@/lib/seo"
import { siteConfig, type FAQ } from "@/lib/site"

export interface LandingSchemaConfig {
  path: string
  serviceName: string
  serviceDescription: string
  areaServed: string | string[]
  faqs: FAQ[]
  breadcrumbs: { name: string; path: string }[]
  includeLocalBusiness?: "kolkata" | "eastern-india"
  regionalService?: {
    slug: string
    name: string
    image: string
    areaServed: string[]
  }
  articleHeadline?: string
  webAppTool?: {
    name: string
    description: string
  }
}

export function buildLandingSchemas(config: LandingSchemaConfig) {
  const schemas: Record<string, unknown>[] = [
    organizationSchema,
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: config.serviceName,
      description: config.serviceDescription,
      serviceType: "AI Automation & Custom AI Agents",
      areaServed: config.areaServed,
      url: absoluteUrl(config.path),
      provider: {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
      },
    },
    faqSchema(config.faqs),
    breadcrumbsSchema(
      config.breadcrumbs.map((b) => ({
        name: b.name,
        url: absoluteUrl(b.path),
      }))
    ),
  ]

  if (config.includeLocalBusiness === "kolkata") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/ai-automation-company-kolkata#localbusiness`,
      name: "LetssAI — Kolkata AI Automation & Engineering Hub",
      url: absoluteUrl(config.path),
      image: absoluteUrl("/media/landing-pages/ai-automation-company-kolkata.png"),
      email: siteConfig.contactEmail || "contact@letssai.com",
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Salt Lake Sector V",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        postalCode: "700091",
        addressCountry: "IN",
      },
      areaServed: [
        "Salt Lake Sector V",
        "New Town",
        "Park Street",
        "Howrah",
        "Burrabazar",
        "Kolkata",
        "West Bengal",
      ],
      parentOrganization: {
        "@id": `${siteConfig.url}/#organization`,
      },
    })
  } else if (config.includeLocalBusiness === "eastern-india") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/ai-transformation-eastern-india#localbusiness`,
      name: "LetssAI — Eastern India AI Transformation Hub",
      url: absoluteUrl(config.path),
      image: absoluteUrl(
        "/media/landing-pages/ai-transformation-eastern-india.png"
      ),
      email: siteConfig.contactEmail || "contact@letssai.com",
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Salt Lake Sector V",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        postalCode: "700091",
        addressCountry: "IN",
      },
      areaServed: [
        "West Bengal",
        "Odisha",
        "Assam",
        "Jharkhand",
        "Bihar",
        "Kolkata",
        "Durgapur",
        "Bhubaneswar",
        "Rourkela",
        "Guwahati",
        "Dibrugarh",
        "Jamshedpur",
        "Ranchi",
        "Patna",
      ],
      parentOrganization: {
        "@id": `${siteConfig.url}/#organization`,
      },
    })
  } else if (config.regionalService) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}${config.path}#regional-service`,
      name: `LetssAI — ${config.regionalService.name} AI Automation & Transformation Practice`,
      url: absoluteUrl(config.path),
      image: absoluteUrl(config.regionalService.image),
      email: siteConfig.contactEmail || "contact@letssai.com",
      priceRange: "₹₹",
      areaServed: config.regionalService.areaServed,
      parentOrganization: {
        "@id": `${siteConfig.url}/#organization`,
      },
    })
  }

  if (config.articleHeadline) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: config.articleHeadline,
      description: config.serviceDescription,
      url: absoluteUrl(config.path),
      datePublished: "2026-12-08",
      dateModified: "2026-12-08",
      author: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/media/letssai_logo.png"),
        },
      },
    })
  }

  if (config.webAppTool) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: config.webAppTool.name,
      description: config.webAppTool.description,
      url: absoluteUrl(config.path),
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
    })
  }

  return schemas
}
