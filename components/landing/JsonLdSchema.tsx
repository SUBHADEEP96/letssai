import { JsonLd } from "@/components/seo/JsonLd"
import {
  buildLandingSchemas,
  type LandingSchemaConfig,
} from "@/lib/landing-pages/schemas"

export function JsonLdSchema({ config }: { config: LandingSchemaConfig }) {
  const schemas = buildLandingSchemas(config)
  return (
    <>
      {schemas.map((schema, index) => (
        <JsonLd key={`${config.path}-schema-${index}`} data={schema} />
      ))}
    </>
  )
}
