"use client"

import { useState } from "react"
import { MapPin, CheckCircle } from "@phosphor-icons/react"

type StateKey = "wb" | "od" | "as" | "jh" | "br"

interface StateCluster {
  id: StateKey
  name: string
  hubs: string
  travelFromKolkata: string
  focusSectors: string
  workflows: string[]
  metric: string
  cx: number
  cy: number
}

const EASTERN_STATES: StateCluster[] = [
  {
    id: "wb",
    name: "West Bengal",
    hubs: "Kolkata · Salt Lake Sector V · Durgapur · Siliguri",
    travelFromKolkata: "Home Engineering HQ (Same-day on-site)",
    focusSectors:
      "Multi-specialty Healthcare, Real Estate, Tea & FMCG Distribution, Steel & Alloys, CA Firms",
    workflows: [
      "Bengali, Hindi & English Voice/WhatsApp receptionists synced with clinic HMS & CRM",
      "Burrabazar & Siliguri distributor order capture directly into TallyPrime",
      "Automated Rajarhat/New Town real estate lead qualification & site-visit scheduling",
    ],
    metric: "14-day pilot go-live",
    cx: 215,
    cy: 205,
  },
  {
    id: "od",
    name: "Odisha",
    hubs: "Bhubaneswar · Cuttack · Rourkela · Paradip",
    travelFromKolkata: "1 hr flight / overnight train from Kolkata HQ",
    focusSectors:
      "Mining & Metals Vendors, Port Logistics, IT/ITES, Hospitality & Healthcare",
    workflows: [
      "Automated vendor RFQ follow-up, PO acknowledgment, and weighbridge challan extraction",
      "24/7 Odia/Hindi/English WhatsApp dispatch status bot for fleet & port contractors",
      "Invoice-to-PO three-way reconciliation into TallyPrime / SAP without manual rekeying",
    ],
    metric: "42% faster vendor ops",
    cx: 165,
    cy: 275,
  },
  {
    id: "as",
    name: "Assam & Northeast",
    hubs: "Guwahati · Dibrugarh · Jorhat · Silchar",
    travelFromKolkata: "1 hr 15 min direct flight from Kolkata HQ",
    focusSectors:
      "Tea Estates & Auctions, Agri-Logistics, Regional Diagnostics, Retail Chains",
    workflows: [
      "Tea estate procurement, garden dispatch logs, and auction broker reporting via WhatsApp",
      "Multi-branch diagnostic center appointment reminders & report-ready notifications",
      "Dealer credit-limit checks and automated order booking across Assam & NE distributors",
    ],
    metric: "38% less manual reporting",
    cx: 345,
    cy: 120,
  },
  {
    id: "jh",
    name: "Jharkhand",
    hubs: "Jamshedpur · Ranchi · Bokaro · Dhanbad",
    travelFromKolkata: "4 hr train / road corridor from Kolkata HQ",
    focusSectors:
      "Steel Ancillaries, Mining Equipment Supply, Heavy Engineering, Automotive Dealers",
    workflows: [
      "Automated RFQ parsing from PDF/email tenders into structured ERP estimation sheets",
      "Spare-parts dealer inquiry bot checking live warehouse stock and dispatch ETAs",
      "Post-service feedback & AMC renewal calling for industrial equipment teams",
    ],
    metric: "3.6x faster quote turnaround",
    cx: 150,
    cy: 180,
  },
  {
    id: "br",
    name: "Bihar",
    hubs: "Patna · Muzaffarpur · Bhagalpur · Gaya",
    travelFromKolkata: "1 hr 10 min flight / overnight train from Kolkata HQ",
    focusSectors:
      "Multi-specialty Clinics, Coaching & Education, MSME Wholesale & Retail, Agri-Inputs",
    workflows: [
      "Hindi Voice AI & WhatsApp admission follow-up for coaching institutes & colleges",
      "Automated clinic appointment booking, lab prep instructions, and no-show reminders",
      "Wholesale dealer reorder capture and GST invoice payment follow-up via WhatsApp",
    ],
    metric: "2.4x lead-to-visit conversion",
    cx: 145,
    cy: 112,
  },
]

export function EasternIndiaMap() {
  const [selected, setSelected] = useState<StateKey>("wb")
  const active =
    EASTERN_STATES.find((s) => s.id === selected) ?? EASTERN_STATES[0]

  return (
    <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-3.5">
        <div>
          <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#B45309] uppercase">
            Interactive Regional Corridor Map
          </p>
          <h3 className="font-editorial mt-0.5 text-xl text-[#141413]">
            Eastern India AI Transformation Clusters
          </h3>
        </div>
        <span className="font-mono-tabular rounded-full border border-[#0F5132]/20 bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#0F5132]">
          5 States · On-Site + Remote
        </span>
      </div>

      {/* State Quick-Select Bar (Keyboard & Mobile Friendly) */}
      <div
        className="mt-3.5 flex flex-wrap gap-1.5"
        role="group"
        aria-label="Select Eastern India state cluster"
      >
        {EASTERN_STATES.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setSelected(st.id)}
            aria-pressed={selected === st.id}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              selected === st.id
                ? "border-[#0F5132] bg-[#0F5132] text-white"
                : "border-[#E5E2DC] bg-[#FAF9F6] text-[#57534E] hover:border-[#0F5132]/50 hover:text-[#141413]"
            }`}
          >
            {st.name}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-stretch">
        {/* Stylized Architectural SVG Corridor Map */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-3 md:col-span-6">
          <div className="my-auto">
            <svg
              viewBox="0 0 430 340"
              className="h-auto w-full"
              role="img"
              aria-label="Interactive corridor map of Eastern India covering West Bengal, Odisha, Assam, Jharkhand, and Bihar connected to Kolkata HQ"
            >
              {/* Subtle Swiss architectural grid lines */}
              <defs>
                <pattern
                  id="east-grid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="#E5E2DC"
                    strokeWidth="0.7"
                  />
                </pattern>
              </defs>
              <rect width="430" height="340" fill="url(#east-grid)" rx="8" />

              {/* Stylized State Polygons */}
              {/* Bihar */}
              <path
                d="M 88 84 L 195 78 L 210 128 L 178 145 L 92 142 Z"
                fill={selected === "br" ? "#D1FAE5" : "#FFFFFF"}
                stroke={selected === "br" ? "#0F5132" : "#CFCAC0"}
                strokeWidth={selected === "br" ? 2 : 1.2}
                className="cursor-pointer transition-colors"
                onClick={() => setSelected("br")}
              />
              {/* Jharkhand */}
              <path
                d="M 96 146 L 182 149 L 204 186 L 176 220 L 106 212 Z"
                fill={selected === "jh" ? "#D1FAE5" : "#FFFFFF"}
                stroke={selected === "jh" ? "#0F5132" : "#CFCAC0"}
                strokeWidth={selected === "jh" ? 2 : 1.2}
                className="cursor-pointer transition-colors"
                onClick={() => setSelected("jh")}
              />
              {/* West Bengal */}
              <path
                d="M 212 95 L 250 90 L 252 135 L 246 248 L 192 240 L 186 190 L 210 148 Z"
                fill={selected === "wb" ? "#D1FAE5" : "#FFFFFF"}
                stroke={selected === "wb" ? "#0F5132" : "#CFCAC0"}
                strokeWidth={selected === "wb" ? 2 : 1.2}
                className="cursor-pointer transition-colors"
                onClick={() => setSelected("wb")}
              />
              {/* Odisha */}
              <path
                d="M 106 218 L 188 226 L 214 252 L 182 312 L 105 296 L 90 256 Z"
                fill={selected === "od" ? "#D1FAE5" : "#FFFFFF"}
                stroke={selected === "od" ? "#0F5132" : "#CFCAC0"}
                strokeWidth={selected === "od" ? 2 : 1.2}
                className="cursor-pointer transition-colors"
                onClick={() => setSelected("od")}
              />
              {/* Assam */}
              <path
                d="M 264 115 L 336 92 L 404 72 L 412 108 L 368 148 L 284 156 L 266 138 Z"
                fill={selected === "as" ? "#D1FAE5" : "#FFFFFF"}
                stroke={selected === "as" ? "#0F5132" : "#CFCAC0"}
                strokeWidth={selected === "as" ? 2 : 1.2}
                className="cursor-pointer transition-colors"
                onClick={() => setSelected("as")}
              />

              {/* Corridor delivery routes radiating from Kolkata HQ */}
              {EASTERN_STATES.filter((s) => s.id !== "wb").map((st) => (
                <line
                  key={`route-${st.id}`}
                  x1={215}
                  y1={205}
                  x2={st.cx}
                  y2={st.cy}
                  stroke={selected === st.id ? "#0F5132" : "#A8A29E"}
                  strokeWidth={selected === st.id ? 2 : 1.2}
                  strokeDasharray="4 4"
                />
              ))}

              {/* Clickable Hub Nodes */}
              {EASTERN_STATES.map((st) => {
                const isSelected = selected === st.id
                return (
                  <g
                    key={st.id}
                    onClick={() => setSelected(st.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={st.cx}
                      cy={st.cy}
                      r={isSelected ? 9 : 6}
                      fill={isSelected ? "#0F5132" : "#FFFFFF"}
                      stroke={st.id === "wb" ? "#B45309" : "#0F5132"}
                      strokeWidth={2}
                    />
                    <text
                      x={st.cx}
                      y={st.cy + 21}
                      textAnchor="middle"
                      fill="#141413"
                      fontSize="10.5"
                      fontWeight={isSelected ? "700" : "600"}
                    >
                      {st.name}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E2DC] px-1 pt-2.5 text-[10px] text-[#57534E]">
            <span className="font-mono-tabular inline-flex items-center gap-1.5">
              <span
                className="inline-block h-2 w-2 rounded-full border border-[#B45309] bg-[#0F5132]"
                aria-hidden="true"
              />
              Kolkata Engineering HQ
            </span>
            <span className="font-mono-tabular">
              Click any state to inspect workflows
            </span>
          </div>
        </div>

        {/* Active State Workflows Side Panel */}
        <div
          aria-live="polite"
          className="flex min-w-0 flex-col justify-between rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-4 md:col-span-6"
        >
          <div className="min-w-0">
            <p className="font-mono-tabular flex items-start gap-1 text-[10px] leading-4 font-semibold text-[#B45309] uppercase">
              <MapPin size={12} weight="fill" className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{active.travelFromKolkata}</span>
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-editorial text-xl text-[#141413]">
                {active.name}
              </h4>
              <span className="font-mono-tabular inline-flex max-w-full rounded-full border border-[#0F5132]/20 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0F5132]">
                {active.metric}
              </span>
            </div>

            <p className="font-mono-tabular mt-1.5 text-[11px] text-[#57534E]">
              Hubs: {active.hubs}
            </p>
            <p className="mt-2.5 text-xs leading-5 text-[#57534E]">
              <strong className="text-[#141413]">Focus Sectors:</strong>{" "}
              {active.focusSectors}
            </p>

            <ul className="mt-3 space-y-2 border-t border-[#E5E2DC] pt-3">
              {active.workflows.map((wf) => (
                <li
                  key={wf}
                  className="flex items-start gap-2 text-xs leading-5 text-[#141413]"
                >
                  <CheckCircle
                    size={14}
                    weight="fill"
                    className="mt-0.5 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>{wf}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
