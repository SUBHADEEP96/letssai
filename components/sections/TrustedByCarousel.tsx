import Image, { type StaticImageData } from "next/image"
import { SealCheck } from "@phosphor-icons/react/dist/ssr"
import bombayShavingLogo from "@/public/media/client-tele/bombay_shaving_company_logo.jpg"
import fortuneGroupLogo from "@/public/media/client-tele/fortunegroupglobal.webp"
import naturesFarmLogo from "@/public/media/client-tele/naturefirm-singapore.png"
import revelationLogo from "@/public/media/client-tele/revelation-real-estate.jpg"
import subkoLogo from "@/public/media/client-tele/subko-coffee.webp"
import tesTecLogo from "@/public/media/client-tele/Tes-tec-pte-ltd.png"

interface ClientLogo {
  name: string
  src: StaticImageData
  imgClassName: string
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: "Bombay Shaving Company",
    src: bombayShavingLogo,
    imgClassName: "h-10 w-10 rounded-lg object-cover sm:h-11 sm:w-11",
  },
  {
    name: "Nature's Farm Singapore",
    src: naturesFarmLogo,
    imgClassName: "h-7 w-auto object-contain sm:h-8",
  },
  {
    name: "Subko Specialty Coffee Roasters",
    src: subkoLogo,
    imgClassName: "h-8 w-auto object-contain sm:h-9",
  },
  {
    name: "Fortune Group Global",
    src: fortuneGroupLogo,
    imgClassName: "h-11 w-auto object-contain sm:h-12",
  },
  {
    name: "TES-TEC Pte Ltd",
    src: tesTecLogo,
    imgClassName: "h-7 w-auto object-contain sm:h-8",
  },
  {
    name: "Revelation Real Estate",
    src: revelationLogo,
    imgClassName: "h-10 w-10 rounded-full object-contain sm:h-11 sm:w-11",
  },
]

function LogoSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-9 pr-9 sm:gap-11 sm:pr-11"
    >
      {CLIENT_LOGOS.map((client) => (
        <li
          key={`${hidden ? "dup-" : ""}${client.name}`}
          className="flex shrink-0 items-center justify-center"
        >
          <Image
            src={client.src}
            alt={client.name}
            loading="eager"
            sizes="160px"
            className={`${client.imgClassName} opacity-100`}
          />
        </li>
      ))}
    </ul>
  )
}

export function TrustedByCarousel() {
  return (
    <section
      aria-label="Trusted by clients"
      className="bg-white py-5 sm:py-6"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 sm:flex-row sm:gap-6 sm:px-6">
        {/* Trusted By Badge */}
        <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-900/15 bg-emerald-50/70 px-3.5 py-1.5">
          <SealCheck
            size={18}
            weight="fill"
            className="shrink-0 text-[#016630]"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold tracking-[0.12em] whitespace-nowrap text-emerald-950 uppercase">
            Trusted by
          </span>
        </div>

        {/* Hairline Vertical Divider */}
        <div
          aria-hidden="true"
          className="hidden h-7 w-px shrink-0 bg-slate-200 sm:block"
        />

        {/* Compact Centered Infinite Looping Carousel Window */}
        <div className="relative w-full min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-trusted-marquee flex w-max items-center hover:[animation-play-state:paused]">
            <LogoSet />
            <LogoSet hidden />
          </div>
        </div>
      </div>
    </section>
  )
}
