import { SearchX, Sparkles } from "lucide-react"

export default function NotFoundIllustration() {
  return (
    <div
      role="img"
      aria-label="Animated 404 page-not-found illustration"
      className="relative mx-auto grid h-[260px] w-[320px] max-w-full place-items-center"
    >
      <div
        aria-hidden="true"
        className="not-found-orbit absolute inset-[22px] rounded-full border border-dashed border-violet-300"
      />

      <div
        aria-hidden="true"
        className="not-found-card relative z-10 flex h-40 w-56 flex-col items-center justify-center rounded-[28px] border border-violet-100 bg-white shadow-[0_20px_60px_rgba(91,33,240,0.16)]"
      >
        <span className="font-heading text-[76px] leading-none font-bold tracking-[0.04em] text-violet-700">
          404
        </span>
        <span className="mt-2 text-[10px] font-bold tracking-[0.28em] text-slate-400 uppercase">
          Lost chapter
        </span>
      </div>

      <div
        aria-hidden="true"
        className="not-found-lens absolute top-7 right-8 z-20 grid size-[58px] place-items-center rounded-full border-[5px] border-violet-600 bg-violet-100 text-violet-700 shadow-lg"
      >
        <SearchX className="size-7" strokeWidth={2} />
        <span className="absolute -right-3 -bottom-2 h-7 w-2 rotate-[-42deg] rounded-full bg-violet-600" />
      </div>

      <Sparkles
        aria-hidden="true"
        className="not-found-sparkle absolute top-8 left-12 size-6 text-amber-400"
      />
      <Sparkles
        aria-hidden="true"
        className="not-found-sparkle not-found-sparkle-delay absolute right-12 bottom-8 size-5 text-violet-400"
      />
    </div>
  )
}
