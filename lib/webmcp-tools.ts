import { industries, services, siteConfig } from "./site"

export const WEBMCP_NAVIGABLE_PATHS = [
  "/",
  "/services",
  ...services.map((s) => s.href),
  "/industries",
  ...industries.map((i) => i.href),
  "/why-letssai",
  "/contact",
  "/ai-discovery",
  "/ai-information",
  "/ai-automation-company-kolkata",
  "/ai-automation-company-india",
  "/ai-transformation-eastern-india",
  "/ai-readiness-guide-2027",
  "/reduce-business-operating-costs-ai-2027",
  "/tools/ai-readiness-assessment",
  "/tools/ai-cost-savings-calculator",
] as const

export type WebMCPNavigablePath = (typeof WEBMCP_NAVIGABLE_PATHS)[number]

export interface WebMCPToolSpec {
  name: string
  description: string
  inputSchema: {
    type: "object"
    properties: Record<string, unknown>
    required?: string[]
    additionalProperties: false
  }
  annotations?: {
    readOnlyHint?: boolean
    idempotentHint?: boolean
  }
}

export const webmcpToolSpecs: WebMCPToolSpec[] = [
  {
    name: "list_letssai_services",
    description:
      "List all AI automation services offered by LetssAI, including AI customer support, AI voice calling and appointment booking, AI sales lead follow-up, custom AI CRM development, and AI system integration.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
  },
  {
    name: "list_letssai_industries",
    description:
      "List all industries LetssAI builds AI workflows for (Real Estate, Healthcare & Clinics, Legal Firms, Education & Coaching, Retail & E-Commerce, and Finance & Accounting) along with their core use cases and URLs.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
  },
  {
    name: "navigate_to_letssai_page",
    description:
      "Navigate the browser to a specific LetssAI page such as a service detail page, industry solution page, Why LetssAI, Contact form, or the AI Discovery consultation booking page.",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          enum: [...WEBMCP_NAVIGABLE_PATHS],
          description: "The relative path on letssai.com to open.",
        },
      },
      required: ["path"],
      additionalProperties: false,
    },
  },
  {
    name: "book_ai_consultation",
    description:
      "Open the LetssAI AI Discovery page (/ai-discovery) so the user can schedule a free 30-minute AI consultation call.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "ask_letssai_assistant",
    description:
      "Ask the LetssAI knowledge assistant a question about LetssAI's AI services, supported industries, integrations (CRM, WhatsApp, email, voice SIP, MCP), or workflow automation approach.",
    inputSchema: {
      type: "object",
      properties: {
        question: {
          type: "string",
          minLength: 2,
          maxLength: 1000,
          description: "The question to ask the LetssAI assistant.",
        },
      },
      required: ["question"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
    },
  },
]

export function getLetssAIServicesSummary() {
  return {
    provider: siteConfig.name,
    website: siteConfig.url,
    services: services.map((service) => ({
      slug: service.slug,
      title: service.title,
      description: service.description,
      url: `${siteConfig.url}${service.href}`,
      href: service.href,
    })),
  }
}

export function getLetssAIIndustriesSummary() {
  return {
    provider: siteConfig.name,
    website: siteConfig.url,
    industries: industries.map((industry) => ({
      slug: industry.slug,
      title: industry.title,
      useCase: industry.useCase,
      url: `${siteConfig.url}${industry.href}`,
      href: industry.href,
    })),
  }
}
