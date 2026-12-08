"use client"

import { useState } from "react"
import { CheckCircle } from "@phosphor-icons/react"

type ToolCategory =
  | "All"
  | "ERP & Accounting"
  | "CRM & Sales"
  | "Messaging & Voice"
  | "Commerce & Payments"

interface ConnectorItem {
  id: string
  name: string
  category: Exclude<ToolCategory, "All">
  protocol: string
  latency: string
  workflow: string
  dpdpPosture: string
}

const CONNECTORS: ConnectorItem[] = [
  {
    id: "tallyprime",
    name: "TallyPrime",
    category: "ERP & Accounting",
    protocol: "XML Server / ODBC Connector",
    latency: "1.1 s sync",
    workflow:
      "Auto-creates draft sales orders, verifies dealer credit limits, and triggers WhatsApp payment reminders on overdue GST invoices.",
    dpdpPosture: "Local bridge keeps financial ledgers inside your Windows/VPC perimeter.",
  },
  {
    id: "zoho-crm",
    name: "Zoho CRM",
    category: "CRM & Sales",
    protocol: "REST API v6 + Webhooks + MCP",
    latency: "420 ms",
    workflow:
      "Qualifies incoming IndiaMART/web/WhatsApp leads, logs AI voice call summaries, and updates deal stages without rep data entry.",
    dpdpPosture: "OAuth2 scoped tokens with field-level PII masking before inference.",
  },
  {
    id: "whatsapp-api",
    name: "WhatsApp Business API",
    category: "Messaging & Voice",
    protocol: "Official Meta Cloud API",
    latency: "< 800 ms",
    workflow:
      "Runs 24/7 multilingual support, interactive booking carousels, catalog ordering, and verified opt-in follow-up sequences.",
    dpdpPosture: "Timestamped opt-in/opt-out ledger stored per customer number.",
  },
  {
    id: "razorpay",
    name: "Razorpay",
    category: "Commerce & Payments",
    protocol: "Payment Links API + Webhooks",
    latency: "350 ms",
    workflow:
      "Generates UPI/card payment links inside WhatsApp or post-call, then auto-reconciles paid status to CRM and Tally.",
    dpdpPosture: "Zero card/UPI credentials touch the AI agent — PCI-DSS delegated.",
  },
  {
    id: "shopify-india",
    name: "Shopify India",
    category: "Commerce & Payments",
    protocol: "Admin GraphQL + Webhooks",
    latency: "490 ms",
    workflow:
      "Verifies high-RTO COD orders via AI voice calls, recovers abandoned carts on WhatsApp, and answers Shiprocket tracking queries.",
    dpdpPosture: "Order lookups scoped strictly to verified phone/order-ID pairs.",
  },
  {
    id: "leadsquared",
    name: "LeadSquared",
    category: "CRM & Sales",
    protocol: "REST API + Activity Webhooks",
    latency: "510 ms",
    workflow:
      "Calls education, healthcare, and real estate leads within 15 seconds of form fill and books counselor or site-visit slots.",
    dpdpPosture: "Role-based activity writes with immutable audit trail per lead.",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "CRM & Sales",
    protocol: "HubSpot v3 API + MCP Server",
    latency: "390 ms",
    workflow:
      "Enriches B2B SaaS inquiries, routes enterprise prospects to calendar booking, and logs structured call transcripts automatically.",
    dpdpPosture: "Zero-data-retention LLM endpoints; no model training on CRM records.",
  },
  {
    id: "exotel-ozonetel",
    name: "Exotel / Ozonetel",
    category: "Messaging & Voice",
    protocol: "SIP Trunk + Bidirectional Media Streams",
    latency: "320 ms voice",
    workflow:
      "Powers Indian-accented English, Hindi, Bengali, Tamil, and Marathi Voice AI agents with instant warm transfer to human agents.",
    dpdpPosture: "Indian telephony compliance (TRAI DND checks + call recording consent).",
  },
]

const CATEGORIES: ToolCategory[] = [
  "All",
  "ERP & Accounting",
  "CRM & Sales",
  "Messaging & Voice",
  "Commerce & Payments",
]

export function StackIntegrationMatrix() {
  const [category, setCategory] = useState<ToolCategory>("All")
  const [selectedId, setSelectedId] = useState<string>("tallyprime")

  const filtered =
    category === "All"
      ? CONNECTORS
      : CONNECTORS.filter((c) => c.category === category)

  const active =
    CONNECTORS.find((c) => c.id === selectedId) ?? filtered[0] ?? CONNECTORS[0]

  return (
    <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-3.5">
        <div>
          <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#B45309] uppercase">
            Interactive Stack Matrix
          </p>
          <h3 className="font-editorial mt-0.5 text-xl text-[#141413]">
            Indian Enterprise Tool Connectors
          </h3>
        </div>
        <span className="font-mono-tabular text-xs text-[#0F5132]">
          {filtered.length} connectors shown
        </span>
      </div>

      {/* Category Filter Pills */}
      <div
        className="mt-3.5 flex flex-wrap gap-1.5"
        role="group"
        aria-label="Filter Indian business tool connectors"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat)
              const nextList =
                cat === "All"
                  ? CONNECTORS
                  : CONNECTORS.filter((c) => c.category === cat)
              if (nextList.length && !nextList.some((c) => c.id === selectedId)) {
                setSelectedId(nextList[0].id)
              }
            }}
            aria-pressed={category === cat}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              category === cat
                ? "border-[#0F5132] bg-[#0F5132] text-white"
                : "border-[#E5E2DC] bg-[#FAF9F6] text-[#57534E] hover:border-[#0F5132]/50 hover:text-[#141413]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Connector Cards Grid */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {filtered.map((item) => {
          const isSelected = item.id === active.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              aria-pressed={isSelected}
              className={`rounded-xl border p-3 text-left transition-colors ${
                isSelected
                  ? "border-[#0F5132] bg-[#FAF9F6] ring-1 ring-[#0F5132]"
                  : "border-[#E5E2DC] bg-white hover:border-[#0F5132]/50"
              }`}
            >
              <span className="block text-xs font-semibold text-[#141413]">
                {item.name}
              </span>
              <span className="font-mono-tabular mt-1 block text-[10px] text-[#0F5132]">
                {item.latency}
              </span>
            </button>
          )
        })}
      </div>

      {/* Selected Connector Details */}
      <div
        aria-live="polite"
        className="mt-4 rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[#141413]">
            {active.name}
          </span>
          <span className="font-mono-tabular rounded-full border border-[#E5E2DC] bg-white px-2.5 py-0.5 text-[11px] text-[#57534E]">
            {active.protocol}
          </span>
        </div>
        <p className="mt-2 text-xs leading-5 text-[#141413]">
          {active.workflow}
        </p>
        <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-5 text-[#0F5132]">
          <CheckCircle
            size={14}
            weight="fill"
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <span>
            <strong>DPDP Posture:</strong> {active.dpdpPosture}
          </span>
        </p>
      </div>
    </div>
  )
}
