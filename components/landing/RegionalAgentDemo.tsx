"use client"

import { useState } from "react"
import {
  Camera,
  CaretLeft,
  Microphone,
  Phone,
  Plus,
  VideoCamera,
} from "@phosphor-icons/react"
import type { RegionalDemoScenario } from "@/lib/landing-pages/regional-hubs-types"

function OfficialWhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="WhatsApp"
    >
      <circle cx="16" cy="16" r="16" fill="#25D366" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23.5 8.5C21.5 6.5 18.8 5.4 16 5.4 10.2 5.4 5.5 10.1 5.5 15.9c0 1.9.5 3.7 1.4 5.3L5.4 26.6l5.6-1.5c1.5.8 3.2 1.3 5 1.3h0c5.8 0 10.5-4.7 10.5-10.5 0-2.8-1.1-5.5-3-7.4zm-7.5 16.1h0c-1.6 0-3.1-.4-4.5-1.2l-.3-.2-3.3.9.9-3.2-.2-.3c-.9-1.4-1.3-3-1.3-4.7 0-4.8 3.9-8.7 8.7-8.7 2.3 0 4.5.9 6.2 2.5 1.6 1.7 2.5 3.9 2.5 6.2 0 4.8-3.9 8.7-8.7 8.7zm4.8-6.5c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.4.1-.2.1-.3 0-.4-.1-.1-.6-1.5-.8-2-.2-.6-.5-.5-.6-.5h-.5c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.3 4.8.7.3 1.3.5 1.8.7.8.2 1.4.2 2 .1.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function VerifiedBadge() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-3.5 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 1.2l1.6 1.1 1.9-.2.8 1.7 1.7.8-.2 1.9L14.8 8l-1 1.5.2 1.9-1.7.8-.8 1.7-1.9-.2L8 14.8l-1.6-1.1-1.9.2-.8-1.7-1.7-.8.2-1.9L1.2 8l1-1.5-.2-1.9 1.7-.8.8-1.7 1.9.2L8 1.2z"
        fill="#25D366"
      />
      <path
        d="M5.4 8.2l1.7 1.7 3.6-3.7"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BlueDoubleCheck() {
  return (
    <svg
      viewBox="0 0 16 11"
      className="inline-block h-[10px] w-[14px] shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1.2 6.1L4.2 9.1L10.3 2.4"
        stroke="#53BDEB"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 6.1L8.5 9.1L14.6 2.4"
        stroke="#53BDEB"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function RegionalAgentDemo({
  scenarios,
}: {
  scenarios: [RegionalDemoScenario, RegionalDemoScenario]
}) {
  const [scenarioIdx, setScenarioIdx] = useState<0 | 1>(0)
  const [langIdx, setLangIdx] = useState<number>(0)

  const currentScenario = scenarios[scenarioIdx]
  const safeLangIdx =
    langIdx < currentScenario.languages.length ? langIdx : 0
  const currentLang = currentScenario.languages[safeLangIdx]

  return (
    <div className="flex flex-col items-center">
      {/* Compact External Controls */}
      <div className="mb-3.5 flex w-full max-w-[360px] flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Business scenario"
          className="inline-flex rounded-full border border-[#E5E2DC] bg-white p-0.5 shadow-2xs"
        >
          {scenarios.map((item, idx) => (
            <button
              key={item.tabLabel}
              type="button"
              role="tab"
              aria-selected={scenarioIdx === idx}
              onClick={() => {
                setScenarioIdx(idx as 0 | 1)
                setLangIdx(0)
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                scenarioIdx === idx
                  ? "bg-[#141413] text-white"
                  : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>

        <div
          role="tablist"
          aria-label="Conversation language"
          className="inline-flex rounded-full border border-[#E5E2DC] bg-white p-0.5 shadow-2xs"
        >
          {currentScenario.languages.map((lang, idx) => (
            <button
              key={lang.code}
              type="button"
              role="tab"
              aria-selected={safeLangIdx === idx}
              onClick={() => setLangIdx(idx)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                safeLangIdx === idx
                  ? "bg-[#0F5132] text-white"
                  : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Realistic Recent iPhone Frame */}
      <div className="relative w-full max-w-[360px] rounded-[46px] bg-[#1C1C1E] p-[9px] shadow-[0_24px_60px_-20px_rgba(20,20,19,0.38)] ring-1 ring-black/15">
        <span
          aria-hidden="true"
          className="absolute top-24 -left-[2.5px] h-7 w-[2.5px] rounded-l bg-[#2C2C2E]"
        />
        <span
          aria-hidden="true"
          className="absolute top-36 -left-[2.5px] h-11 w-[2.5px] rounded-l bg-[#2C2C2E]"
        />
        <span
          aria-hidden="true"
          className="absolute top-50 -left-[2.5px] h-11 w-[2.5px] rounded-l bg-[#2C2C2E]"
        />
        <span
          aria-hidden="true"
          className="absolute top-38 -right-[2.5px] h-14 w-[2.5px] rounded-r bg-[#2C2C2E]"
        />

        {/* iPhone Inner Screen */}
        <div className="overflow-hidden rounded-[38px] bg-[#EFEAE2]">
          {/* iOS Status Bar + Dynamic Island */}
          <div className="relative flex items-center justify-between bg-[#F6F6F6] px-6 pt-3 pb-1.5 text-[11px] font-semibold tracking-tight text-[#111B21]">
            <span>9:41</span>
            <div
              aria-hidden="true"
              className="absolute top-2.5 left-1/2 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#09090B]"
            />
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <rect x="0.5" y="6.5" width="2" height="3" rx="0.6" fill="#111B21" />
                <rect x="4" y="4.5" width="2" height="5" rx="0.6" fill="#111B21" />
                <rect x="7.5" y="2.5" width="2" height="7" rx="0.6" fill="#111B21" />
                <rect x="11" y="0.5" width="2" height="9" rx="0.6" fill="#111B21" />
              </svg>
              <svg width="20" height="10" viewBox="0 0 22 11" fill="none">
                <rect
                  x="0.75"
                  y="0.75"
                  width="18"
                  height="9.5"
                  rx="2.6"
                  stroke="#111B21"
                  strokeWidth="1.2"
                />
                <rect x="2.5" y="2.5" width="13.5" height="6" rx="1.2" fill="#111B21" />
                <path
                  d="M20 3.7v3.6c.7-.2 1.2-.9 1.2-1.8s-.5-1.6-1.2-1.8z"
                  fill="#111B21"
                />
              </svg>
            </div>
          </div>

          {/* Native iOS WhatsApp Chat Navigation Header */}
          <div className="flex items-center justify-between border-b border-[#E2E2E2] bg-[#F6F6F6]/95 px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <CaretLeft
                size={20}
                weight="bold"
                className="shrink-0 text-[#111B21]"
                aria-hidden="true"
              />
              <div className="relative shrink-0">
                <div
                  className={`flex size-9 items-center justify-center rounded-full text-xs font-bold text-white ${currentScenario.avatarBg}`}
                >
                  {currentScenario.avatarInitials}
                </div>
                <span className="absolute -right-0.5 -bottom-0.5 rounded-full bg-white p-[1px]">
                  <OfficialWhatsAppIcon className="size-3.5" />
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <p className="truncate text-[13px] font-semibold text-[#111B21]">
                    {currentScenario.businessName}
                  </p>
                  <VerifiedBadge />
                </div>
                <p className="text-[11px] leading-tight text-[#667781]">online</p>
              </div>
            </div>

            <div
              className="flex shrink-0 items-center gap-3.5 pr-1 text-[#111B21]"
              aria-hidden="true"
            >
              <VideoCamera size={19} weight="regular" />
              <Phone size={18} weight="regular" />
            </div>
          </div>

          {/* WhatsApp Chat Wallpaper & Messages */}
          <div
            className="space-y-2 px-3 py-3"
            style={{
              backgroundColor: "#EFEAE2",
              backgroundImage:
                "radial-gradient(rgba(17,27,33,0.035) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          >
            <div className="flex justify-center pb-0.5">
              <span className="rounded-md bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-[#54656F] shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
                Today
              </span>
            </div>

            {currentLang.lines.map((line, index) => {
              const isCustomer = line.speaker === "Customer"
              return (
                <div
                  key={`${scenarioIdx}-${currentLang.code}-${index}`}
                  className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[84%] rounded-[12px] px-2.5 py-1.5 text-[12px] leading-[1.38] text-[#111B21] shadow-[0_1px_1px_rgba(11,20,26,0.1)] ${
                      isCustomer
                        ? "rounded-tr-[3px] bg-[#D9FDD3]"
                        : "rounded-tl-[3px] bg-white"
                    }`}
                  >
                    <p>{line.text}</p>
                    <div className="mt-0.5 flex items-center justify-end gap-1 text-[9.5px] text-[#667781]">
                      <span>{line.time}</span>
                      {isCustomer && <BlueDoubleCheck />}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Native iOS WhatsApp Bottom Composer Bar */}
          <div className="border-t border-[#E4E1DB] bg-[#F6F6F6] px-2.5 pt-2 pb-1.5">
            <div className="flex items-center gap-2">
              <Plus
                size={20}
                weight="regular"
                className="shrink-0 text-[#111B21]"
                aria-hidden="true"
              />
              <div className="flex flex-1 items-center justify-between rounded-full border border-[#D8D8DC] bg-white px-3 py-1.5 text-[12px] text-[#8E8E93]">
                <span>Message</span>
                <OfficialWhatsAppIcon className="size-4 shrink-0" />
              </div>
              <Camera
                size={19}
                weight="regular"
                className="shrink-0 text-[#111B21]"
                aria-hidden="true"
              />
              <Microphone
                size={19}
                weight="regular"
                className="shrink-0 text-[#111B21]"
                aria-hidden="true"
              />
            </div>

            <div className="mt-2.5 flex justify-center" aria-hidden="true">
              <div className="h-[4px] w-[112px] rounded-full bg-[#111B21]/80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
