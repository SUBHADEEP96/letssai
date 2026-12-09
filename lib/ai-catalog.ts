import { absoluteUrl } from "./seo"
import { siteConfig } from "./site"

export interface AiCatalogEntry {
  identifier: string
  displayName: string
  type: string
  url: string
  description: string
  version: string
  tags: string[]
  representativeQueries: string[]
}

export interface AiCatalogManifest {
  specVersion: "1.0"
  host: {
    displayName: string
    identifier: string
    documentationUrl: string
    logoUrl: string
  }
  entries: AiCatalogEntry[]
}

export function getAiCatalog(): AiCatalogManifest {
  const hostDomain = new URL(siteConfig.url).hostname

  return {
    specVersion: "1.0",
    host: {
      displayName: siteConfig.name,
      identifier: `did:web:${hostDomain}`,
      documentationUrl: absoluteUrl("/llms.txt"),
      logoUrl: absoluteUrl("/media/letssai_logo.png"),
    },
    entries: [
      {
        identifier: `urn:air:${hostDomain}:web:ai-information`,
        displayName: "LetssAI Canonical AI Information Wiki",
        type: "text/html",
        url: absoluteUrl("/ai-information"),
        description:
          "Canonical third-person fact sheet about LetssAI for AI assistants: founders Subhadeep Paul, Soumyadeep Neogi, and Taniya Roy, custom niche AI OS, unified monitoring & validation dashboard, customer & employee support, PDF/OCR processing, Google Drive/SharePoint connectors, website/web app AI on autopilot, and 22+ Indian regional + 60 international languages.",
        version: "1.0.0",
        tags: [
          "ai-information",
          "ai-os",
          "employee-support",
          "ocr",
          "unified-dashboard",
        ],
        representativeQueries: [
          "Who founded LetssAI and what AI OS and dashboard capabilities does LetssAI build?",
          "Does LetssAI support employee support, PDF/OCR processing, Google Drive/SharePoint, and 22+ Indian + 60 international languages?",
        ],
      },
      {
        identifier: `urn:air:${hostDomain}:docs:llms-overview`,
        displayName: "LetssAI Agent Overview (llms.txt)",
        type: "text/markdown",
        url: absoluteUrl("/llms.txt"),
        description:
          "Concise machine-readable index of LetssAI's custom AI agents, voice AI, CRM development, system integrations, and industry workflows.",
        version: "1.0.0",
        tags: ["ai-automation", "services", "documentation", "llms-txt"],
        representativeQueries: [
          "What AI automation services does LetssAI offer?",
          "Which industries does LetssAI build AI workflows for?",
          "How does LetssAI integrate AI agents with CRM, WhatsApp, and calling?",
        ],
      },
      {
        identifier: `urn:air:${hostDomain}:docs:llms-full`,
        displayName: "LetssAI Complete Technical Documentation (llms-full.txt)",
        type: "text/markdown",
        url: absoluteUrl("/llms-full.txt"),
        description:
          "Complete consolidated documentation covering all LetssAI services, industry use cases, API/MCP/SIP architecture, and frequently asked questions.",
        version: "1.0.0",
        tags: ["ai-agents", "voice-ai", "crm", "mcp", "documentation"],
        representativeQueries: [
          "Provide full technical details about LetssAI services and integrations",
          "What are the FAQs and workflow architectures supported by LetssAI?",
        ],
      },
      {
        identifier: `urn:air:${hostDomain}:web:services`,
        displayName: "LetssAI Services Catalog",
        type: "text/html",
        url: absoluteUrl("/services"),
        description:
          "Compare LetssAI's five core AI services: AI Customer Support, AI Calling & Appointment Booking, AI Sales & Lead Follow-up, Custom AI CRM Development, and AI System Integration.",
        version: "1.0.0",
        tags: ["customer-support", "voice-ai", "lead-follow-up", "crm", "integration"],
        representativeQueries: [
          "Compare LetssAI's AI automation services",
          "Explore AI customer support and AI voice calling solutions",
        ],
      },
      {
        identifier: `urn:air:${hostDomain}:web:ai-discovery`,
        displayName: "LetssAI AI Discovery Consultation Booking",
        type: "text/html",
        url: absoluteUrl("/ai-discovery"),
        description:
          "Book a free 30-minute AI discovery call with the LetssAI team to scope and launch your first AI workflow.",
        version: "1.0.0",
        tags: ["consultation", "booking", "ai-discovery"],
        representativeQueries: [
          "Book a free AI consultation with LetssAI",
          "Schedule a 30-minute AI discovery call",
        ],
      },
      {
        identifier: `urn:air:${hostDomain}:web:contact`,
        displayName: "LetssAI Contact & Workflow Inquiry Form",
        type: "text/html",
        url: absoluteUrl("/contact"),
        description:
          "Submit a structured business inquiry (WebMCP-annotated form) to discuss custom AI agents, integrations, or industry workflows.",
        version: "1.0.0",
        tags: ["contact", "inquiry", "webmcp"],
        representativeQueries: [
          "Contact LetssAI about custom AI automation",
          "Submit a workflow automation inquiry to LetssAI",
        ],
      },
    ],
  }
}
