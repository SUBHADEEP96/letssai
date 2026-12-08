"use client"

import { useState } from "react"
import { CheckCircle } from "@phosphor-icons/react"

interface LeakageIndustry {
  id: string
  label: string
  workloadCut: string
  typicalLeakage: string
  workflows: {
    name: string
    manualPain: string
    automatedResult: string
    hoursSaved: string
  }[]
}

const LEAKAGE_INDUSTRIES: LeakageIndustry[] = [
  {
    id: "clinics",
    label: "Clinics & Hospitals",
    workloadCut: "46% front-desk workload cut",
    typicalLeakage: "₹1,10,000–₹2,80,000 / mo in missed bookings & no-shows",
    workflows: [
      {
        name: "24/7 Multilingual Appointment Desk",
        manualPain:
          "Receptionists miss 30%+ of evening & peak-hour calls while checking patients in.",
        automatedResult:
          "AI voice & WhatsApp agent answers in English, Hindi, or Bengali and books directly into clinic slots.",
        hoursSaved: "90 hrs/mo saved",
      },
      {
        name: "Automated Prep & No-Show Reminders",
        manualPain:
          "Staff manually call patients to confirm fasting labs and reschedules.",
        automatedResult:
          "Scheduled WhatsApp + voice confirmations cut no-shows by 35% and auto-fill canceled slots.",
        hoursSaved: "45 hrs/mo saved",
      },
      {
        name: "Lab Report & Billing FAQ Triage",
        manualPain:
          "Repeat phone calls asking 'Is my report ready?' clog front-desk lines.",
        automatedResult:
          "Verified patient lookup sends secure report status and escalates clinical questions to nurses.",
        hoursSaved: "55 hrs/mo saved",
      },
    ],
  },
  {
    id: "real-estate",
    label: "Real Estate",
    workloadCut: "48% presales workload cut",
    typicalLeakage: "₹1,80,000–₹4,50,000 / mo in cold portal leads",
    workflows: [
      {
        name: "15-Second Portal Lead Calling",
        manualPain:
          "99acres, MagicBricks, and Meta leads sit untouched for hours while reps are on site.",
        automatedResult:
          "AI calls and messages every lead in seconds, qualifying budget, BHK preference, and timeline.",
        hoursSaved: "120 hrs/mo saved",
      },
      {
        name: "Automated Site-Visit Booking & Reminders",
        manualPain:
          "Back-and-forth WhatsApp coordination causes weekend visit drop-offs.",
        automatedResult:
          "Books visits onto rep calendars, sends Google Maps pins, and confirms attendance 2 hours prior.",
        hoursSaved: "50 hrs/mo saved",
      },
      {
        name: "Zero-Entry CRM Pipeline Sync",
        manualPain:
          "Sales reps skip logging call notes in Zoho/LeadSquared, blinding management reports.",
        automatedResult:
          "Every call summary, recording, and buyer intent tag writes back to CRM automatically.",
        hoursSaved: "40 hrs/mo saved",
      },
    ],
  },
  {
    id: "manufacturing",
    label: "Manufacturing & Distribution",
    workloadCut: "44% back-office workload cut",
    typicalLeakage: "₹1,40,000–₹3,60,000 / mo in manual order & invoice rework",
    workflows: [
      {
        name: "WhatsApp Dealer Order to TallyPrime",
        manualPain:
          "Back-office clerks retype hundreds of dealer WhatsApp orders and voice notes into Tally.",
        automatedResult:
          "AI parses SKU quantities, checks stock & credit limits, and creates draft sales orders automatically.",
        hoursSaved: "110 hrs/mo saved",
      },
      {
        name: "Vendor RFQ & PO Tracking",
        manualPain:
          "Procurement teams manually chase quotes and delivery dates across email and phone.",
        automatedResult:
          "Automated vendor reminders update procurement sheets and flag delayed consignments early.",
        hoursSaved: "65 hrs/mo saved",
      },
      {
        name: "Automated Payment & Ledger Follow-Up",
        manualPain:
          "Accounts teams spend 2 days weekly calling dealers for overdue receivables.",
        automatedResult:
          "Polite WhatsApp + voice reminders with Tally ledger statements accelerate DSO collections.",
        hoursSaved: "50 hrs/mo saved",
      },
    ],
  },
  {
    id: "retail",
    label: "Wholesale & Retail",
    workloadCut: "42% support & ops workload cut",
    typicalLeakage: "₹95,000–₹2,40,000 / mo in COD RTO & support tickets",
    workflows: [
      {
        name: "AI Voice COD Order Verification",
        manualPain:
          "Fake or impulse COD orders drive 20%–30% reverse-logistics RTO losses.",
        automatedResult:
          "Automated verification call confirms address and intent before warehouse dispatch.",
        hoursSaved: "75 hrs/mo saved",
      },
      {
        name: "Order, Returns & Exchange Automation",
        manualPain:
          "Support agents spend 70% of shifts copying tracking links from Shopify/Shiprocket.",
        automatedResult:
          "AI resolves WISMO and policy-compliant return requests directly on WhatsApp and web chat.",
        hoursSaved: "95 hrs/mo saved",
      },
      {
        name: "Abandoned Cart & Reorder Recovery",
        manualPain:
          "High-intent shoppers drop off at checkout without timely follow-up.",
        automatedResult:
          "Triggered WhatsApp and voice reminders answer sizing/delivery doubts and send UPI links.",
        hoursSaved: "35 hrs/mo saved",
      },
    ],
  },
  {
    id: "accounting",
    label: "Accounting & CA Firms",
    workloadCut: "49% compliance chasing cut",
    typicalLeakage: "₹85,000–₹2,20,000 / mo in senior staff admin hours",
    workflows: [
      {
        name: "Automated GST & Audit Document Collection",
        manualPain:
          "Articles and managers chase clients repeatedly on WhatsApp/email for bank statements and bills.",
        automatedResult:
          "Scheduled client nudges collect, classify, and verify missing monthly compliance documents.",
        hoursSaved: "105 hrs/mo saved",
      },
      {
        name: "Invoice & Expense Data Extraction",
        manualPain:
          "Manual voucher entry from PDFs and scanned bills peaks sharply before filing deadlines.",
        automatedResult:
          "Schema-validated OCR + AI extraction prepares structured Tally-ready voucher batches.",
        hoursSaved: "80 hrs/mo saved",
      },
      {
        name: "Client Deadline & Filing Status Updates",
        manualPain:
          "Routine 'Has my GSTR-3B been filed?' messages interrupt billable advisory work.",
        automatedResult:
          "Automated filing confirmations and instant WhatsApp status lookup free up partners and managers.",
        hoursSaved: "40 hrs/mo saved",
      },
    ],
  },
]

export function IndustryCostLeakageTabs() {
  const [activeId, setActiveId] = useState<string>("clinics")
  const current =
    LEAKAGE_INDUSTRIES.find((item) => item.id === activeId) ??
    LEAKAGE_INDUSTRIES[0]

  return (
    <section
      aria-labelledby="cost-leakage-heading"
      className="border-b border-[#E5E2DC] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#B45309] uppercase">
            Sector-Specific Margin Recovery
          </p>
          <h2
            id="cost-leakage-heading"
            className="font-editorial mt-3 text-3xl leading-tight text-[#141413] sm:text-4xl"
          >
            Where Indian Businesses Leak 40%–50% of Manual Operating Capacity
          </h2>
          <p className="mt-3 text-base leading-7 text-[#57534E]">
            Select your sector to inspect the exact three workflows that reduce
            repetitive internal workload without disrupting your existing ERP or
            accounting software.
          </p>
        </div>

        {/* Accessible Tablist */}
        <div
          role="tablist"
          aria-label="Select industry to inspect cost-leakage workflows"
          className="mt-8 flex flex-wrap gap-2 border-b border-[#E5E2DC] pb-4"
        >
          {LEAKAGE_INDUSTRIES.map((ind) => {
            const isActive = ind.id === current.id
            return (
              <button
                key={ind.id}
                role="tab"
                type="button"
                id={`tab-${ind.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${ind.id}`}
                onClick={() => setActiveId(ind.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] ${
                  isActive
                    ? "border-[#0F5132] bg-[#0F5132] text-white"
                    : "border-[#E5E2DC] bg-[#FAF9F6] text-[#57534E] hover:border-[#0F5132]/50 hover:text-[#141413]"
                }`}
              >
                {ind.label}
              </button>
            )
          })}
        </div>

        {/* Active Industry Tab Panel */}
        <div
          id={`panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="mt-6"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] px-5 py-4">
            <span className="font-mono-tabular text-sm font-semibold text-[#0F5132]">
              {current.workloadCut}
            </span>
            <span className="font-mono-tabular text-xs text-[#57534E]">
              Typical recoverable leakage:{" "}
              <strong className="text-[#141413]">{current.typicalLeakage}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {current.workflows.map((wf, idx) => (
              <article
                key={wf.name}
                className="flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#B45309]">
                      WORKFLOW 0{idx + 1}
                    </span>
                    <span className="font-mono-tabular rounded-full border border-[#0F5132]/20 bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F5132]">
                      {wf.hoursSaved}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-[#141413]">
                    {wf.name}
                  </h3>
                  <p className="mt-3 text-xs leading-5 text-[#57534E]">
                    <strong className="text-[#141413]">Manual Bottleneck:</strong>{" "}
                    {wf.manualPain}
                  </p>
                  <p className="mt-2.5 flex items-start gap-2 text-xs leading-5 text-[#141413]">
                    <CheckCircle
                      size={15}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <span>{wf.automatedResult}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
