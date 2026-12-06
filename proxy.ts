import createMiddleware from "next-intl/middleware"
import type { NextRequest } from "next/server"
import { routing } from "./i18n/routing"

const handleI18nRouting = createMiddleware(routing)
const AI_CATALOG_LINK =
  '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json", </.well-known/ard.json>; rel="ard"; type="application/json"'

export default function proxy(request: NextRequest) {
  const response = handleI18nRouting(request)
  const existingLink = response.headers.get("link")
  response.headers.set(
    "link",
    existingLink ? `${existingLink}, ${AI_CATALOG_LINK}` : AI_CATALOG_LINK
  )
  return response
}

export const config = {
  matcher: [
    "/((?!api|lsai-studio|_next|media|favicon.ico|manifest.webmanifest|robots.txt|sitemap.xml|llms\\.txt|llms-full\\.txt|webhooks|integrations|.*\\..*).*)",
  ],
}
