"use client"

import { useState } from "react"
import { ArrowRight, ShieldCheck, CheckCircle } from "@phosphor-icons/react"

interface ArchitectureNode {
  id: string
  stage: string
  title: string
  subtitle: string
  latency: string
  protocol: string
  security: string
  payloadExample: string
  escalationRule: string
}

const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "inbound",
    stage: "STAGE 01 · INTAKE",
    title: "Inbound Call / WhatsApp / Email",
    subtitle: "SIP Telephony · WhatsApp Business API · Web & Email",
    latency: "< 250 ms capture",
    protocol: "Official WhatsApp Cloud API, Exotel/Ozonetel SIP Trunk, IMAP/Webhook",
    security: "TLS 1.3 encryption in transit, sender verification, DPDP consent stamping",
    payloadExample:
      '{ "channel": "whatsapp", "lang": "bn-IN", "intent": "appointment_booking", "phone": "+91-98XXX-XXXXX" }',
    escalationRule:
      "Unrecognized caller audio or distressed sentiment immediately rings front-desk queue.",
  },
  {
    id: "agent",
    stage: "STAGE 02 · ORCHESTRATION",
    title: "LetssAI Custom Agent + Guardrails",
    subtitle: "Grounded RAG · Deterministic Rules · Policy Enforcement",
    latency: "420 ms–900 ms decision",
    protocol: "Zero-Data-Retention LLM + Strict JSON Schema Tool Calling + MCP Connectors",
    security:
      "Hallucination blocks, PII masking before inference, RBAC permissions, immutable audit logs",
    payloadExample:
      '{ "action": "verify_slot_and_quote", "grounded_doc": "sop_v2.4", "confidence": 0.97, "approval_required": false }',
    escalationRule:
      "Any discount exception, medical/legal advice query, or confidence < 0.85 hands off with full transcript.",
  },
  {
    id: "systems",
    stage: "STAGE 03 · EXECUTION",
    title: "Zoho / Tally / HubSpot / Google Sheets",
    subtitle: "Bi-Directional Sync · Zero Legacy ERP Replacement",
    latency: "< 1.2 s write-back",
    protocol: "REST APIs, Webhooks, TallyPrime XML/ODBC Bridge, OAuth2 Scoped Tokens",
    security:
      "Idempotent write keys (no duplicate invoices/leads), scoped read/write service accounts, retry queues",
    payloadExample:
      '{ "zoho_lead_id": "ZL-88412", "tally_voucher": "PENDING_APPROVAL", "whatsapp_confirm": "DELIVERED" }',
    escalationRule:
      "If downstream ERP is offline, writes queue safely with exponential retry and ops Slack/email alert.",
  },
]

export function WorkflowArchitectureDiagram({
  eyebrow = "Reference Architecture",
  heading = "How Data Moves Securely Across Your Existing Stack",
  description = "Click any stage below to inspect the exact integration protocol, latency target, security boundary, and human escalation rule.",
}: {
  eyebrow?: string
  heading?: string
  description?: string
}) {
  const [selectedId, setSelectedId] = useState<string>("agent")
  const active =
    ARCHITECTURE_NODES.find((n) => n.id === selectedId) ?? ARCHITECTURE_NODES[1]

  return (
    <section
      aria-labelledby="architecture-heading"
      className="border-b border-[#E5E2DC] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
            {eyebrow}
          </p>
          <h2
            id="architecture-heading"
            className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-[#57534E]">
            {description}
          </p>
        </div>

        {/* Interactive 3-Node Flow */}
        <div
          className="mt-10 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]"
          role="group"
          aria-label="Interactive workflow architecture stages"
        >
          {ARCHITECTURE_NODES.map((node, index) => {
            const isSelected = node.id === active.id
            return (
              <div key={node.id} className="contents">
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  aria-controls="architecture-inspector"
                  className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] ${
                    isSelected
                      ? "border-[#0F5132] bg-[#FAF9F6] ring-1 ring-[#0F5132]"
                      : "border-[#E5E2DC] bg-white hover:border-[#0F5132]/50 hover:bg-[#FAF9F6]/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.1em] text-[#B45309]">
                        {node.stage}
                      </span>
                      <span className="font-mono-tabular rounded-full border border-[#E5E2DC] bg-white px-2.5 py-0.5 text-[11px] text-[#0F5132]">
                        {node.latency}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-[#141413]">
                      {node.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#57534E]">{node.subtitle}</p>
                  </div>
                  <span className="font-mono-tabular mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132]">
                    {isSelected ? "Inspecting stage" : "Inspect data flow"}
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </button>

                {index < ARCHITECTURE_NODES.length - 1 && (
                  <div
                    className="hidden items-center justify-center text-[#A8A29E] lg:flex"
                    aria-hidden="true"
                  >
                    <ArrowRight size={20} weight="bold" />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Selected Node Technical Inspector */}
        <div
          id="architecture-inspector"
          aria-live="polite"
          className="mt-6 rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2DC] pb-4">
            <div>
              <p className="font-mono-tabular text-xs font-semibold text-[#0F5132] uppercase">
                {active.stage} — Technical Specification
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#141413]">
                {active.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0F5132]/20 bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#0F5132]">
              <ShieldCheck size={14} weight="fill" aria-hidden="true" />
              DPDP & Zero-Retention Ready
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#57534E] uppercase">
                Connector Protocol
              </p>
              <p className="mt-1.5 text-sm leading-6 text-[#141413]">
                {active.protocol}
              </p>
            </div>
            <div>
              <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#57534E] uppercase">
                Security & Guardrails
              </p>
              <p className="mt-1.5 text-sm leading-6 text-[#141413]">
                {active.security}
              </p>
            </div>
            <div>
              <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#57534E] uppercase">
                Human Escalation Rule
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-sm leading-6 text-[#141413]">
                <CheckCircle
                  size={16}
                  weight="fill"
                  className="mt-1 shrink-0 text-[#15803D]"
                  aria-hidden="true"
                />
                <span>{active.escalationRule}</span>
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-[#E5E2DC] bg-white px-4 py-3">
            <p className="font-mono-tabular text-[11px] font-semibold text-[#57534E] uppercase">
              Sample Verified Event Payload
            </p>
            <code className="font-mono-tabular mt-1 block overflow-x-auto text-xs text-[#0F5132]">
              {active.payloadExample}
            </code>
          </div>
        </div>
      </div>
    </section>
  )
}
