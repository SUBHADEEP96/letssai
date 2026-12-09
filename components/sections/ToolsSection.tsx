"use client"

import type { CSSProperties, ReactNode } from "react"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { OpenAIIcon } from "@/components/site/AISummaryIcons"
import "./tools-hub.css"

function GoogleDriveLogo() {
  return (
    <svg viewBox="0 0 87.3 78" fill="none" aria-hidden="true">
      <path
        d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5l5.4 9.35z"
        fill="#0066DA"
      />
      <path
        d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3L1.2 48.5A9.06 9.06 0 0 0 0 53h27.5L43.65 25z"
        fill="#00AC47"
      />
      <path
        d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5 7.9 12.3z"
        fill="#EA4335"
      />
      <path
        d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2L43.65 25z"
        fill="#00832D"
      />
      <path
        d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2L59.8 53z"
        fill="#2684FC"
      />
      <path
        d="M73.4 26.5l-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5l-12.65-22z"
        fill="#FFBA00"
      />
    </svg>
  )
}

function WhatsAppLogo() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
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

function GmailLogo() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M5.5 39h6V23.5L3 17v19.5A2.5 2.5 0 0 0 5.5 39z"
        fill="#4285F4"
      />
      <path
        d="M36.5 39h6a2.5 2.5 0 0 0 2.5-2.5V17l-8.5 6.5V39z"
        fill="#34A853"
      />
      <path
        d="M36.5 11.5v12L45 17v-3.2A4.8 4.8 0 0 0 37.3 10l-.8 1.5z"
        fill="#FBBC04"
      />
      <path
        d="M11.5 23.5v-12L24 21l12.5-9.5v12L24 33 11.5 23.5z"
        fill="#EA4335"
      />
      <path
        d="M3 13.8V17l8.5 6.5v-12L10.7 10A4.8 4.8 0 0 0 3 13.8z"
        fill="#C5221F"
      />
    </svg>
  )
}

function GoogleSheetsLogo() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M31 4H12a4 4 0 0 0-4 4v32a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V13l-9-9z"
        fill="#0F9D58"
      />
      <path d="M31 4v9h9l-9-9z" fill="#87CEAC" />
      <path
        d="M15 22h18v14H15V22zm2.5 2.5v3h5.5v-3h-5.5zm8 0v3h5v-3h-5zm-8 5.5v3.5h5.5V30h-5.5zm8 0v3.5h5V30h-5z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function HubSpotLogo() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M35.2 18.2v-5.7a3.6 3.6 0 1 0-3.2 0v5.7a8.7 8.7 0 0 0-4.3 2l-11.2-8.7a3.9 3.9 0 1 0-2 2.6l10.9 8.5a8.8 8.8 0 0 0 .2 8.7l-3.4 3.4a3.2 3.2 0 1 0 2.3 2.3l3.4-3.4a8.7 8.7 0 1 0 7.3-15.4zm-1.6 13.3a4.6 4.6 0 1 1 0-9.2 4.6 4.6 0 0 1 0 9.2z"
        fill="#FF7A59"
      />
    </svg>
  )
}

function GoogleCalendarLogo() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M13 13h22v22H13V13z" fill="#FFFFFF" />
      <path
        d="M13 6h22v7H13V6zM6 13h7v22H6V13z"
        fill="#4285F4"
      />
      <path d="M35 13h7v22h-7V13z" fill="#FBBC04" />
      <path d="M13 35h22v7H13v-7z" fill="#34A853" />
      <path d="M6 10a4 4 0 0 1 4-4h3v7H6v-3z" fill="#1967D2" />
      <path d="M35 6h3a4 4 0 0 1 4 4v3h-7V6z" fill="#1967D2" />
      <path d="M6 35h7v7h-3a4 4 0 0 1-4-4v-3z" fill="#188038" />
      <path d="M35 35h7l-7 7v-7z" fill="#EA4335" />
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fill="#1A73E8"
        fontSize="16"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        31
      </text>
    </svg>
  )
}

function SharePointLogo() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="25" cy="17" r="11" fill="#036C70" />
      <circle cx="33" cy="27" r="8.5" fill="#1A9BA1" />
      <circle cx="24" cy="35" r="7" fill="#37C6D0" />
      <rect x="6" y="15" width="18" height="18" rx="3" fill="#03585D" />
      <path
        d="M15.1 29.1c-2.3 0-3.8-.9-4.3-2.5l1.9-.8c.3.9 1.1 1.5 2.4 1.5 1.2 0 2-.5 2-1.3 0-.8-.6-1.1-2.2-1.5l-.8-.2c-2-.5-3-1.4-3-3 0-1.9 1.6-3.1 3.9-3.1 1.9 0 3.4.8 3.9 2.2l-1.8.8c-.3-.7-1-1.2-2.1-1.2-1.1 0-1.8.5-1.8 1.2 0 .7.5 1.1 2 1.4l.8.2c2.3.5 3.3 1.4 3.3 3.1 0 2-1.6 3.2-4.2 3.2z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function OutlookLogo() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="17" y="7" width="24" height="18" rx="2.5" fill="#0364B8" />
      <path d="M17 14h24v11H17V14z" fill="#28A8EA" />
      <path
        d="M16 20l13 8.5L42 20v17.5a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 16 37.5V20z"
        fill="#0078D4"
      />
      <path
        d="M16 20l13 9 13-9v2.2L29 31.2 16 22.2V20z"
        fill="#50D9FF"
      />
      <rect x="6" y="14" width="18" height="18" rx="3" fill="#0A2767" />
      <path
        d="M15 28.4c-3.1 0-5.1-2.1-5.1-5.4s2-5.4 5.1-5.4 5.1 2.1 5.1 5.4-2 5.4-5.1 5.4zm0-2.1c1.7 0 2.7-1.3 2.7-3.3s-1-3.3-2.7-3.3-2.7 1.3-2.7 3.3 1 3.3 2.7 3.3z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function ClaudeLogo() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g stroke="#D97757" strokeWidth="3.2" strokeLinecap="round">
        <line x1="24" y1="6" x2="24" y2="42" />
        <line x1="6" y1="24" x2="42" y2="24" />
        <line x1="11.3" y1="11.3" x2="36.7" y2="36.7" />
        <line x1="36.7" y1="11.3" x2="11.3" y2="36.7" />
        <line x1="15.2" y1="7.8" x2="32.8" y2="40.2" />
        <line x1="32.8" y1="7.8" x2="15.2" y2="40.2" />
        <line x1="7.8" y1="15.2" x2="40.2" y2="32.8" />
        <line x1="40.2" y1="15.2" x2="7.8" y2="32.8" />
      </g>
      <circle cx="24" cy="24" r="4.5" fill="#D97757" />
    </svg>
  )
}

function CheckBadge() {
  return (
    <span className="lti-tick" aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="none">
        <path
          d="M2.5 6.3L4.9 8.7L9.5 3.6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

type ToolTile = {
  id: number
  label: string
  x: number
  y: number
  floatDelay: string
  icon: ReactNode
}

const toolTiles: ToolTile[] = [
  {
    id: 0,
    label: "Google Drive",
    x: 205,
    y: 157,
    floatDelay: "0s",
    icon: <GoogleDriveLogo />,
  },
  {
    id: 1,
    label: "WhatsApp",
    x: 205,
    y: 65,
    floatDelay: "-0.67s",
    icon: <WhatsAppLogo />,
  },
  {
    id: 2,
    label: "Gmail",
    x: 297,
    y: 65,
    floatDelay: "-1.34s",
    icon: <GmailLogo />,
  },
  {
    id: 3,
    label: "Google Sheets",
    x: 389,
    y: 65,
    floatDelay: "-2.01s",
    icon: <GoogleSheetsLogo />,
  },
  {
    id: 4,
    label: "HubSpot CRM",
    x: 389,
    y: 157,
    floatDelay: "-2.68s",
    icon: <HubSpotLogo />,
  },
  {
    id: 5,
    label: "Google Calendar",
    x: 389,
    y: 249,
    floatDelay: "-3.35s",
    icon: <GoogleCalendarLogo />,
  },
  {
    id: 6,
    label: "SharePoint",
    x: 297,
    y: 249,
    floatDelay: "-4.02s",
    icon: <SharePointLogo />,
  },
  {
    id: 7,
    label: "Outlook",
    x: 205,
    y: 249,
    floatDelay: "-4.69s",
    icon: <OutlookLogo />,
  },
  {
    id: 8,
    label: "Claude",
    x: 113,
    y: 157,
    floatDelay: "-5.36s",
    icon: <ClaudeLogo />,
  },
  {
    id: 9,
    label: "OpenAI",
    x: 481,
    y: 157,
    floatDelay: "-6.03s",
    icon: <OpenAIIcon className="text-slate-900" />,
  },
]

const ecosystemTags = [
  "Websites & Web Apps",
  "Voice & SIP Calling",
  "WhatsApp Business",
  "Zoho, HubSpot & Custom CRMs",
  "TallyPrime & ERPs",
  "Google Drive & SharePoint",
  "APIs & MCP Connectors",
]

type ToolsSectionProps = {
  title: string
  description: string
}

export function ToolsSection({ title, description }: ToolsSectionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const [isLive, setIsLive] = useState(true)

  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setIsLive(entry.isIntersecting)
        }
      },
      { rootMargin: "120px 0px", threshold: 0.05 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section bg-gradient-to-b from-[#f7f8f4] via-emerald-50/30 to-[#f7f8f4]">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:mt-4 sm:text-lg sm:leading-8">
          {description}
        </p>

        {/* Horizontal Connected Hub Stage */}
        <div className="mx-auto mt-8 max-w-[840px] sm:mt-10">
          <div
            ref={stageRef}
            className="lti-stage"
            data-live={isLive ? "true" : "false"}
            role="img"
            aria-label="LetssAI connects horizontally with Google Drive, WhatsApp, Gmail, Google Sheets, HubSpot CRM, Google Calendar, SharePoint, Outlook, Claude, and OpenAI."
          >
            {/* Ghost rounded-square lattice background */}
            <div className="lti-lattice" aria-hidden="true" />

            {/* Static spoke connector lines */}
            <svg
              className="lti-wires"
              viewBox="0 0 660 380"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M146 190H514M330 98V282M238 98L422 282M422 98L238 282"
                stroke="#059669"
                strokeOpacity="0.24"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            {/* 10 sequential inward blink-pass light streaks */}
            {toolTiles.map((tile) => (
              <span
                key={`run-${tile.id}`}
                className={`lti-run lti-run--${tile.id}`}
                aria-hidden="true"
              >
                <i />
              </span>
            ))}

            {/* 10 surrounding connected tool tiles */}
            {toolTiles.map((tile) => (
              <div
                key={tile.label}
                className={`lti-app lti-app--${tile.id}`}
                style={{
                  left: `calc(var(--u) * ${tile.x})`,
                  top: `calc(var(--u) * ${tile.y})`,
                }}
              >
                <div
                  className="lti-float"
                  style={{ "--float": tile.floatDelay } as CSSProperties}
                >
                  <div className="lti-face" title={tile.label}>
                    <span className="lti-icon">{tile.icon}</span>
                    <CheckBadge />
                    <span className="lti-tip">{tile.label}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Central LetssAI Hub */}
            <div className="lti-hub">
              <span className="lti-ring" aria-hidden="true" />
              <span className="lti-echo" aria-hidden="true" />
              <div className="lti-hub-face" title="LetssAI">
                <Image
                  src="/media/letssai_green_icon.png"
                  alt="LetssAI hub"
                  width={96}
                  height={96}
                  className="lti-hub-logo"
                />
                <span className="lti-tip">LetssAI Core Hub</span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean semantic ecosystem strip */}
        <ul
          aria-label="Supported business systems and channels"
          className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2 sm:mt-7"
        >
          {ecosystemTags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-emerald-900/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
