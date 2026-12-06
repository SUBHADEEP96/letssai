import "react"

export interface WebMCPToolAnnotations {
  readOnlyHint?: boolean
  destructiveHint?: boolean
  idempotentHint?: boolean
  openWorldHint?: boolean
}

export interface WebMCPToolDefinition {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: WebMCPToolAnnotations
  execute: (
    input: Record<string, unknown>,
    client?: { signal?: AbortSignal }
  ) => Promise<unknown> | unknown
}

export interface WebMCPRegisterOptions {
  signal?: AbortSignal
}

export interface ModelContext {
  registerTool: (
    tool: WebMCPToolDefinition,
    options?: WebMCPRegisterOptions
  ) => Promise<void> | void
  unregisterTool?: (name: string) => Promise<void> | void
  provideContext?: (context: { tools: WebMCPToolDefinition[] }) => Promise<void> | void
  clearContext?: () => Promise<void> | void
}

declare global {
  interface Document {
    modelContext?: ModelContext
  }

  interface Navigator {
    modelContext?: ModelContext
  }
}

declare module "react" {
  interface FormHTMLAttributes<T> {
    toolname?: string
    tooldescription?: string
    toolautosubmit?: boolean | ""
  }

  interface InputHTMLAttributes<T> {
    toolparamdescription?: string
    toolparamtitle?: string
  }

  interface SelectHTMLAttributes<T> {
    toolparamdescription?: string
    toolparamtitle?: string
  }

  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string
    toolparamtitle?: string
  }
}
