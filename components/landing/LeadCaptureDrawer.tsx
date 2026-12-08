"use client"

import { useEffect, useRef, useState } from "react"
import { X, CheckCircle, ArrowRight } from "@phosphor-icons/react"
import { Link } from "@/i18n/navigation"
import { INDUSTRIES, PHONE_COUNTRIES } from "@/lib/contact/options"

export interface LeadCaptureDrawerProps {
  open: boolean
  onClose: () => void
  title: string
  subtitle: string
  sourcePage: string
  summaryItems: { label: string; value: string }[]
  prefilledNotes: string
  submitLabel?: string
}

export function LeadCaptureDrawer({
  open,
  onClose,
  title,
  subtitle,
  sourcePage,
  summaryItems,
  prefilledNotes,
  submitLabel = "Request Tailored AI Roadmap",
}: LeadCaptureDrawerProps) {
  const startedAt = useRef<number>(Date.now())
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [industry, setIndustry] = useState("other")
  const [phoneCountry, setPhoneCountry] = useState("IN")
  const [phone, setPhone] = useState("")
  const [preferredContactMethod, setPreferredContactMethod] = useState<
    "whatsapp" | "phone" | "email"
  >("whatsapp")
  const [notes, setNotes] = useState(prefilledNotes)
  const [status, setStatus] = useState<
    { kind: "idle" } | { kind: "sending" } | { kind: "success"; msg: string } | { kind: "error"; msg: string }
  >({ kind: "idle" })

  useEffect(() => {
    setNotes(prefilledNotes)
  }, [prefilledNotes])

  useEffect(() => {
    if (!open) return
    startedAt.current = Date.now()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onClose])

  if (!open) return null

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus({ kind: "sending" })
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          industry,
          phoneCountry,
          phone,
          preferredContactMethod,
          automationNeed: notes.slice(0, 3000),
          consent: true,
          sourcePage,
          website: "",
          formStartedAt: Math.min(startedAt.current, Date.now() - 2000),
        }),
      })
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean
        message?: string
      } | null
      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.message ||
            "Could not submit right now. You can book directly on our AI Discovery calendar."
        )
      }
      setStatus({
        kind: "success",
        msg:
          data.message ||
          "Received! A LetssAI solutions engineer will send your tailored roadmap within 1 business day.",
      })
    } catch (err) {
      setStatus({
        kind: "error",
        msg:
          err instanceof Error
            ? err.message
            : "Something went wrong. Please book directly via AI Discovery.",
      })
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141413]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#E5E2DC] bg-[#FAF9F6] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
          <div>
            <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              LetssAI Engineering Review
            </p>
            <h2
              id="lead-drawer-title"
              className="font-editorial mt-1 text-2xl text-[#141413]"
            >
              {title}
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="rounded-full border border-[#E5E2DC] bg-white p-2 text-[#57534E] transition-colors hover:text-[#141413]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Captured Live Estimates Summary */}
        <div className="mt-5 rounded-xl border border-[#E5E2DC] bg-white p-4">
          <p className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#0F5132] uppercase">
            Attached Scenario Figures
          </p>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
            {summaryItems.map((item) => (
              <div key={item.label}>
                <dt className="text-[#57534E]">{item.label}</dt>
                <dd className="font-mono-tabular mt-0.5 text-sm font-semibold text-[#141413]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {status.kind === "success" ? (
          <div className="mt-6 rounded-xl border border-[#0F5132]/25 bg-[#ECFDF5] p-5">
            <div className="flex items-center gap-2 text-[#0F5132]">
              <CheckCircle size={20} weight="fill" aria-hidden="true" />
              <span className="font-semibold">Scenario Received</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-[#141413]">{status.msg}</p>
            <Link
              href="/ai-discovery"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              Or pick a 30-min call slot now
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            toolname="submit_calculator_roadmap_request"
            tooldescription="Submit calculated AI ROI or readiness assessment numbers to receive a customized LetssAI transformation roadmap."
            className="mt-5 space-y-4"
          >
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-[#141413]">
                Full Name *
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  name="name"
                  autoComplete="name"
                  toolparamdescription="Full name of the requester"
                  className="mt-1 w-full rounded-lg border border-[#D6D3CD] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#0F5132] focus:outline-none"
                />
              </label>
              <label className="block text-xs font-semibold text-[#141413]">
                Work Email *
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  name="email"
                  autoComplete="email"
                  toolparamdescription="Business email address"
                  className="mt-1 w-full rounded-lg border border-[#D6D3CD] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#0F5132] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-[#141413]">
                Company *
                <input
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  name="company"
                  autoComplete="organization"
                  toolparamdescription="Company or business name"
                  className="mt-1 w-full rounded-lg border border-[#D6D3CD] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#0F5132] focus:outline-none"
                />
              </label>
              <label className="block text-xs font-semibold text-[#141413]">
                Industry *
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  name="industry"
                  toolparamdescription="Industry sector"
                  className="mt-1 w-full rounded-lg border border-[#D6D3CD] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#0F5132] focus:outline-none"
                >
                  {INDUSTRIES.map((ind) => (
                    <option key={ind.value} value={ind.value}>
                      {ind.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="text-xs font-semibold text-[#141413]">
                <span>Phone / WhatsApp *</span>
                <div className="mt-1 flex rounded-lg border border-[#D6D3CD] bg-white">
                  <select
                    aria-label="Phone country code"
                    value={phoneCountry}
                    onChange={(e) => setPhoneCountry(e.target.value)}
                    className="rounded-l-lg border-r border-[#E5E2DC] bg-transparent px-2 py-2.5 text-xs text-[#141413] focus:outline-none"
                  >
                    {PHONE_COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.dialCode}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    type="tel"
                    aria-label="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98300 00000"
                    className="min-w-0 flex-1 rounded-r-lg bg-transparent px-3 py-2.5 text-sm text-[#141413] focus:outline-none"
                  />
                </div>
              </div>
              <label className="block text-xs font-semibold text-[#141413]">
                Preferred Channel
                <select
                  value={preferredContactMethod}
                  onChange={(e) =>
                    setPreferredContactMethod(
                      e.target.value as "whatsapp" | "phone" | "email"
                    )
                  }
                  className="mt-1 w-full rounded-lg border border-[#D6D3CD] bg-white px-3 py-2.5 text-sm text-[#141413] focus:border-[#0F5132] focus:outline-none"
                >
                  <option value="whatsapp">WhatsApp</option>
                  <option value="phone">Phone Call</option>
                  <option value="email">Email</option>
                </select>
              </label>
            </div>

            <label className="block text-xs font-semibold text-[#141413]">
              Pre-filled Scenario & Notes
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                name="automationNeed"
                toolparamdescription="Summary of the user's calculated metrics and automation goals"
                className="font-mono-tabular mt-1 w-full rounded-lg border border-[#D6D3CD] bg-white p-3 text-xs leading-5 text-[#141413] focus:border-[#0F5132] focus:outline-none"
              />
            </label>

            {status.kind === "error" && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
              >
                {status.msg}
              </p>
            )}

            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0F5132] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] disabled:opacity-60"
            >
              <span>
                {status.kind === "sending" ? "Sending..." : submitLabel}
              </span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </button>

            <p className="text-center text-xs text-[#57534E]">
              Prefer to schedule immediately?{" "}
              <Link
                href="/ai-discovery"
                className="font-semibold text-[#0F5132] underline underline-offset-2"
              >
                Book a 30-min AI Discovery Call
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
