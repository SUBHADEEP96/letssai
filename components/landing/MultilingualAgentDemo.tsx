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

type LangKey = "bn" | "hi" | "en"
type ScenarioKey = "clinic" | "distributor"

interface TranscriptLine {
  speaker: "Customer" | "Business"
  text: string
  time: string
}

interface DemoScenario {
  label: string
  businessName: string
  avatarInitials: string
  avatarBg: string
  syncSummary: string
  transcript: Record<LangKey, TranscriptLine[]>
  escalationNote: string
}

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

const SCENARIOS: Record<ScenarioKey, DemoScenario> = {
  clinic: {
    label: "Salt Lake Clinic",
    businessName: "Salt Lake Heart Clinic",
    avatarInitials: "SL",
    avatarBg: "bg-[#0F5132]",
    syncSummary: "Synced to Clinic HMS · Slot #KOL-4912",
    transcript: {
      bn: [
        {
          speaker: "Customer",
          text: "নমস্কার, আগামীকাল বিকেলে ডঃ সেনের কাছে কার্ডিওলজি অ্যাপয়েন্টমেন্ট পাওয়া যাবে?",
          time: "6:42 PM",
        },
        {
          speaker: "Business",
          text: "নমস্কার! ডঃ অরিজিৎ সেনের আগামীকাল বিকেল ৪:৩০ এবং ৫:১৫-এ স্লট খালি আছে। আপনার নাম ও কোন স্লটটি বুক করব জানাবেন?",
          time: "6:42 PM",
        },
        {
          speaker: "Customer",
          text: "সুমন ব্যানার্জি, ৫:১৫-এর স্লটটা করে দিন।",
          time: "6:43 PM",
        },
        {
          speaker: "Business",
          text: "নিশ্চয়ই সুমন বাবু। আগামীকাল বিকেল ৫:১৫-এ সল্ট লেক ক্লিনিকে আপনার অ্যাপয়েন্টমেন্ট কনফার্ম হয়েছে। রিমাইন্ডার ২ ঘণ্টা আগে চলে যাবে।",
          time: "6:43 PM",
        },
      ],
      hi: [
        {
          speaker: "Customer",
          text: "नमस्ते, कल शाम डॉ. सेन के पास कार्डियोलॉजी अपॉइंटमेंट मिल सकता है क्या?",
          time: "6:42 PM",
        },
        {
          speaker: "Business",
          text: "नमस्ते! डॉ. अरिजीत सेन के पास कल शाम 4:30 PM और 5:15 PM का स्लॉट उपलब्ध है। कृपया अपना नाम और पसंदीदा समय बताएं।",
          time: "6:42 PM",
        },
        {
          speaker: "Customer",
          text: "सुमन बनर्जी, 5:15 वाला बुक कर दीजिए।",
          time: "6:43 PM",
        },
        {
          speaker: "Business",
          text: "धन्यवाद सुमन जी। कल 5:15 PM, सॉल्ट लेक क्लिनिक में आपका अपॉइंटमेंट कन्फर्म हो गया है। 2 घंटे पहले व्हाट्सएप रिमाइंडर मिलेगा।",
          time: "6:43 PM",
        },
      ],
      en: [
        {
          speaker: "Customer",
          text: "Hi, is Dr. Sen available for a cardiology consultation tomorrow evening?",
          time: "6:42 PM",
        },
        {
          speaker: "Business",
          text: "Hello! Dr. Arijit Sen has openings tomorrow at 4:30 PM and 5:15 PM at our Salt Lake clinic. May I have your name and preferred slot?",
          time: "6:42 PM",
        },
        {
          speaker: "Customer",
          text: "Suman Banerjee — please book 5:15 PM.",
          time: "6:43 PM",
        },
        {
          speaker: "Business",
          text: "Confirmed, Mr. Banerjee. Your 5:15 PM appointment is booked, and you'll receive a WhatsApp reminder 2 hours before your visit.",
          time: "6:43 PM",
        },
      ],
    },
    escalationNote:
      "Clinical safety guardrail: Any symptom or emergency query immediately transfers to the nurse triage desk with the complete chat transcript.",
  },
  distributor: {
    label: "Burrabazar FMCG",
    businessName: "Howrah FMCG Trade Desk",
    avatarInitials: "HF",
    avatarBg: "bg-[#1E3A5F]",
    syncSummary: "Logged in TallyPrime · Sales Order #SO-8821",
    transcript: {
      bn: [
        {
          speaker: "Customer",
          text: "দাদা, ৪৫ কার্টন আসাম সিটিসি ৫০০ গ্রাম আর ২০ কার্টন সরষের তেল লাগবে—কালকের হাওড়া ডেলিভারিতে যাবে?",
          time: "11:14 AM",
        },
        {
          speaker: "Business",
          text: "নমস্কার! স্টক চেক করেছি—৪৫ কার্টন সিটিসি টি ও ২০ কার্টন তেল অ্যাভেলেবল আছে। ট্যালি ক্রেডিট লিমিট ঠিক আছে। অর্ডার কনফার্ম করব?",
          time: "11:14 AM",
        },
        {
          speaker: "Customer",
          text: "হ্যাঁ, জিএসটি ইনভয়েস পাঠিয়ে দিন।",
          time: "11:15 AM",
        },
        {
          speaker: "Business",
          text: "অর্ডার #SO-8821 ট্যালিপ্রাইমে লগ হয়েছে। কাল সকাল ১০টার হাওড়া ভ্যানে ডিসপ্যাচ শিডিউল করা হয়েছে।",
          time: "11:15 AM",
        },
      ],
      hi: [
        {
          speaker: "Customer",
          text: "भैया, 45 कार्टन असम सीटीसी 500g और 20 कार्टन सरसों तेल चाहिए—कल हावड़ा डिलीवरी में निकल जाएगा?",
          time: "11:14 AM",
        },
        {
          speaker: "Business",
          text: "नमस्ते! स्टॉक उपलब्ध है और आपका टैली क्रेडिट लिमिट क्लियर है। क्या मैं कल सुबह हावड़ा डिस्पैच के लिए ऑर्डर कन्फर्म कर दूं?",
          time: "11:14 AM",
        },
        {
          speaker: "Customer",
          text: "हां, कन्फर्म करके जीएसटी इनवॉइस भेज दीजिए।",
          time: "11:15 AM",
        },
        {
          speaker: "Business",
          text: "ऑर्डर #SO-8821 TallyPrime में बन गया है। कल सुबह 10 बजे हावड़ा रूट पर डिस्पैच शेड्यूल हो गया है।",
          time: "11:15 AM",
        },
      ],
      en: [
        {
          speaker: "Customer",
          text: "Need 45 cartons Assam CTC 500g and 20 cartons mustard oil — can it make tomorrow's Howrah dispatch?",
          time: "11:14 AM",
        },
        {
          speaker: "Business",
          text: "Checked live inventory and your Tally ledger — both SKUs are in stock and credit limit is clear. Shall I confirm for tomorrow's 10 AM Howrah van?",
          time: "11:14 AM",
        },
        {
          speaker: "Customer",
          text: "Yes, confirm and send the GST proforma.",
          time: "11:15 AM",
        },
        {
          speaker: "Business",
          text: "Sales Order #SO-8821 is logged in TallyPrime and scheduled on the 10 AM Howrah dispatch route.",
          time: "11:15 AM",
        },
      ],
    },
    escalationNote:
      "Commercial guardrail: Credit-limit overrides or custom trade discounts immediately route to the area sales manager on WhatsApp.",
  },
}

const LANGUAGES: { key: LangKey; label: string }[] = [
  { key: "en", label: "English" },
  { key: "bn", label: "বাংলা" },
  { key: "hi", label: "हिन्दी" },
]

export function MultilingualAgentDemo() {
  const [lang, setLang] = useState<LangKey>("en")
  const [scenario, setScenario] = useState<ScenarioKey>("clinic")

  const current = SCENARIOS[scenario]
  const lines = current.transcript[lang]

  return (
    <div className="flex flex-col items-center">
      {/* Clean External Controls Above iPhone */}
      <div className="mb-4 flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex rounded-full border border-[#E5E2DC] bg-white p-0.5"
          role="group"
          aria-label="Select Kolkata business scenario"
        >
          {(["clinic", "distributor"] as ScenarioKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScenario(key)}
              aria-pressed={scenario === key}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                scenario === key
                  ? "bg-[#141413] text-white"
                  : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              {SCENARIOS[key].label}
            </button>
          ))}
        </div>

        <div
          className="inline-flex rounded-full border border-[#E5E2DC] bg-white p-0.5"
          role="group"
          aria-label="Select conversation language"
        >
          {LANGUAGES.map((l) => (
            <button
              key={l.key}
              type="button"
              onClick={() => setLang(l.key)}
              aria-pressed={lang === l.key}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                lang === l.key
                  ? "bg-[#0F5132] text-white"
                  : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Realistic Recent iPhone (iOS 18) Hardware Bezel */}
      <div className="relative mx-auto w-full max-w-[372px] rounded-[3rem] bg-[#1C1C1E] p-[10px] shadow-[0_24px_48px_-20px_rgba(20,20,19,0.38)] ring-1 ring-[#3A3A3C]">
        {/* Subtle Hardware Side Buttons */}
        <span
          aria-hidden="true"
          className="absolute top-28 -left-[3px] h-10 w-[3px] rounded-l bg-[#2C2C2E]"
        />
        <span
          aria-hidden="true"
          className="absolute top-42 -left-[3px] h-10 w-[3px] rounded-l bg-[#2C2C2E]"
        />
        <span
          aria-hidden="true"
          className="absolute top-36 -right-[3px] h-14 w-[3px] rounded-r bg-[#2C2C2E]"
        />

        {/* Inner iPhone Screen */}
        <div className="overflow-hidden rounded-[2.35rem] bg-[#EFEAE2]">
          {/* iOS Status Bar + Dynamic Island */}
          <div className="relative flex items-center justify-between bg-[#F6F6F6] px-6 pt-3 pb-2 text-[11px] font-semibold text-[#111B21]">
            <span className="tracking-tight">9:41</span>
            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="absolute top-2.5 left-1/2 h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-black"
            />
            {/* Signal, Wi-Fi, Battery */}
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <svg width="15" height="10" viewBox="0 0 15 10" fill="none">
                <rect x="0" y="6.5" width="2.4" height="3.5" rx="0.6" fill="#111B21" />
                <rect x="3.8" y="4.5" width="2.4" height="5.5" rx="0.6" fill="#111B21" />
                <rect x="7.6" y="2.5" width="2.4" height="7.5" rx="0.6" fill="#111B21" />
                <rect x="11.4" y="0.5" width="2.4" height="9.5" rx="0.6" fill="#111B21" />
              </svg>
              <svg width="14" height="10" viewBox="0 0 16 12" fill="none">
                <path
                  d="M8 9.8a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zm-3.2-2a4.6 4.6 0 016.4 0M2.2 5.2a8.2 8.2 0 0111.6 0"
                  stroke="#111B21"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex items-center gap-[1px]">
                <div className="flex h-[10px] w-[20px] items-center rounded-[3px] border border-[#111B21]/60 p-[1.5px]">
                  <div className="h-full w-[82%] rounded-[1.5px] bg-[#111B21]" />
                </div>
                <div className="h-[4px] w-[1.5px] rounded-r bg-[#111B21]/60" />
              </div>
            </div>
          </div>

          {/* Authentic iOS WhatsApp Navigation Header */}
          <div className="flex items-center justify-between border-b border-black/8 bg-[#F6F6F6] px-2.5 py-2">
            <div className="flex min-w-0 items-center gap-1.5">
              <CaretLeft
                size={20}
                weight="bold"
                className="shrink-0 text-[#111B21]"
                aria-hidden="true"
              />
              <div className="relative shrink-0">
                <div
                  className={`flex size-9 items-center justify-center rounded-full text-xs font-bold text-white ${current.avatarBg}`}
                >
                  {current.avatarInitials}
                </div>
                <span className="absolute -right-0.5 -bottom-0.5 rounded-full bg-white p-[1px]">
                  <OfficialWhatsAppIcon className="size-3.5" />
                </span>
              </div>
              <div className="min-w-0 pl-1">
                <div className="flex items-center gap-1">
                  <p className="truncate text-[13px] leading-tight font-semibold text-[#111B21]">
                    {current.businessName}
                  </p>
                  <VerifiedBadge />
                </div>
                <p className="text-[11px] leading-tight text-[#667781]">
                  online
                </p>
              </div>
            </div>

            <div
              className="flex shrink-0 items-center gap-3.5 pr-1.5 text-[#111B21]"
              aria-hidden="true"
            >
              <VideoCamera size={19} weight="regular" />
              <Phone size={18} weight="regular" />
            </div>
          </div>

          {/* Authentic WhatsApp Chat Canvas (#EFEAE2 wallpaper) */}
          <div
            aria-live="polite"
            className="space-y-2 px-3 py-3"
            style={{
              backgroundColor: "#EFEAE2",
              backgroundImage:
                "radial-gradient(rgba(17, 27, 33, 0.045) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          >
            {/* Date Chip */}
            <div className="flex justify-center pb-0.5">
              <span className="rounded-md bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-[#54656F] shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
                Today
              </span>
            </div>

            {/* WhatsApp Message Bubbles */}
            {lines.map((line, i) => {
              const isCustomer = line.speaker === "Customer"
              return (
                <div
                  key={`${lang}-${scenario}-${i}`}
                  className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`relative max-w-[84%] rounded-2xl px-3 py-1.5 text-[12.5px] leading-[1.38] text-[#111B21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] ${
                      isCustomer
                        ? "rounded-tr-[4px] bg-[#D9FDD3]"
                        : "rounded-tl-[4px] bg-white"
                    }`}
                  >
                    <span>{line.text}</span>
                    <span className="float-right mt-1 ml-2 inline-flex items-center gap-1 text-[10px] leading-none text-[#667781]">
                      <span>{line.time}</span>
                      {isCustomer && <BlueDoubleCheck />}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Authentic iOS WhatsApp Bottom Composer Bar */}
          <div className="border-t border-black/8 bg-[#F6F6F6] px-2.5 pt-2 pb-1.5">
            <div className="flex items-center gap-2 text-[#111B21]" aria-hidden="true">
              <Plus size={20} weight="regular" className="shrink-0" />
              <div className="flex flex-1 items-center justify-between rounded-full border border-black/10 bg-white px-3 py-1.5 text-[12px] text-[#8696A0]">
                <span>Message</span>
                <OfficialWhatsAppIcon className="size-4 opacity-90" />
              </div>
              <Camera size={19} weight="regular" className="shrink-0" />
              <Microphone size={19} weight="regular" className="shrink-0" />
            </div>
            {/* iOS Home Indicator */}
            <div className="mt-2.5 flex justify-center pb-0.5" aria-hidden="true">
              <div className="h-[4px] w-[116px] rounded-full bg-[#1C1C1E]/80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
