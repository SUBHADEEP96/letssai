export interface TldrBullet {
  metric: string
  detail: string
}

export function ExecutiveTldrCard({
  heading = "Executive TL;DR — Key Operational Outcomes",
  summary,
  bullets,
}: {
  heading?: string
  summary: string
  bullets: TldrBullet[]
}) {
  return (
    <section
      aria-labelledby="executive-tldr-heading"
      className="border-b border-[#E5E2DC] bg-[#FAF9F6] py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#E5E2DC] bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
                Executive Summary · TL;DR
              </p>
              <h2
                id="executive-tldr-heading"
                className="font-editorial mt-2 text-2xl leading-snug text-[#141413] sm:text-[1.75rem]"
              >
                {heading}
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#57534E]">
                {summary}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {bullets.map((bullet, idx) => (
                <li
                  key={bullet.metric}
                  className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-sm font-semibold text-[#0F5132]">
                      {bullet.metric}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#78716C]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#57534E]">
                    {bullet.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
