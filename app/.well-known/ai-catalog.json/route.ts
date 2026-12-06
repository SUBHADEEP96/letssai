import { getAiCatalog } from "@/lib/ai-catalog"

export function GET() {
  return Response.json(getAiCatalog(), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
