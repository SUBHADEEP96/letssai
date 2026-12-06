"use client"

import { useEffect } from "react"
import { useRouter } from "@/i18n/navigation"
import {
  WEBMCP_NAVIGABLE_PATHS,
  getLetssAIIndustriesSummary,
  getLetssAIServicesSummary,
  webmcpToolSpecs,
  type WebMCPNavigablePath,
} from "@/lib/webmcp-tools"
import type { WebMCPToolDefinition } from "@/types/webmcp"

async function queryLetssAIAssistant(
  question: string,
  signal?: AbortSignal
): Promise<{ answer: string; sources?: string[] }> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: [{ role: "user", content: question.trim().slice(0, 1000) }],
    }),
    signal,
  })

  if (!response.body) {
    throw new Error("Assistant response stream was unavailable.")
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ""
  let answer = ""
  const sources: string[] = []

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split("\n")
    buffer = lines.pop() ?? ""
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed) continue
      try {
        const event = JSON.parse(trimmed) as {
          type?: string
          delta?: string
          message?: string
          sources?: Array<{ url?: string; title?: string }>
        }
        if (event.type === "delta" && typeof event.delta === "string") {
          answer += event.delta
        } else if (event.type === "sources" && Array.isArray(event.sources)) {
          for (const source of event.sources) {
            if (source.url) sources.push(source.url)
          }
        } else if (event.type === "error" && event.message) {
          throw new Error(event.message)
        }
      } catch (err) {
        if (err instanceof Error && err.message && !err.message.includes("JSON")) {
          throw err
        }
      }
    }
  }

  return {
    answer: answer.trim() || "No response was generated. Please visit /contact.",
    ...(sources.length ? { sources } : {}),
  }
}

export function WebMCPProvider() {
  const router = useRouter()

  useEffect(() => {
    if (typeof window === "undefined") return

    const modelContext = document.modelContext ?? navigator.modelContext
    if (!modelContext || typeof modelContext.registerTool !== "function") return

    const controller = new AbortController()
    const registeredNames: string[] = []

    const executors: Record<string, WebMCPToolDefinition["execute"]> = {
      list_letssai_services: async () => getLetssAIServicesSummary(),
      list_letssai_industries: async () => getLetssAIIndustriesSummary(),
      navigate_to_letssai_page: async (input) => {
        const rawPath = typeof input?.path === "string" ? input.path : ""
        if (!WEBMCP_NAVIGABLE_PATHS.includes(rawPath as WebMCPNavigablePath)) {
          return {
            navigated: false,
            error: `Unsupported path "${rawPath}".`,
            supportedPaths: WEBMCP_NAVIGABLE_PATHS,
          }
        }
        router.push(rawPath)
        return { navigated: true, path: rawPath }
      },
      book_ai_consultation: async () => {
        router.push("/ai-discovery")
        return {
          navigated: true,
          path: "/ai-discovery",
          message: "Opened the LetssAI 30-minute AI discovery booking page.",
        }
      },
      ask_letssai_assistant: async (input, client) => {
        const question =
          typeof input?.question === "string" ? input.question.trim() : ""
        if (question.length < 2) {
          return { error: "Please provide a question with at least 2 characters." }
        }
        return queryLetssAIAssistant(question, client?.signal)
      },
    }

    for (const spec of webmcpToolSpecs) {
      const execute = executors[spec.name]
      if (!execute) continue
      try {
        const result = modelContext.registerTool(
          {
            ...spec,
            execute,
          },
          { signal: controller.signal }
        )
        registeredNames.push(spec.name)
        if (result && typeof (result as Promise<void>).catch === "function") {
          ;(result as Promise<void>).catch(() => {})
        }
      } catch {
        // Ignore if browser rejects registration in unsupported contexts
      }
    }

    return () => {
      controller.abort()
      if (typeof modelContext.unregisterTool === "function") {
        for (const name of registeredNames) {
          try {
            const res = modelContext.unregisterTool(name)
            if (res && typeof (res as Promise<void>).catch === "function") {
              ;(res as Promise<void>).catch(() => {})
            }
          } catch {
            // Already unregistered via AbortSignal
          }
        }
      }
    }
  }, [router])

  return null
}
