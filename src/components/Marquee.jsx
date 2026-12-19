import { Asterisk } from 'lucide-react'

const ITEMS = [
  'Your Temperature. Your Way.',
  '24-Hour Cold Retention',
  '12-Hour Hot Retention',
  'Digital Temperature Display',
  'Built-in Power Bank',
]

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-4 font-display text-[1.35rem] font-extrabold uppercase leading-none tracking-[-0.035em] text-white sm:px-6 sm:text-[1.8rem] lg:text-[2.05rem]">
            {item}
          </span>
          <Asterisk className="h-5 w-5 shrink-0 text-ink sm:h-6 sm:w-6" strokeWidth={2.4} aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <section aria-hidden="true" className="relative overflow-hidden bg-mist py-5 sm:py-7">
      <div className="marquee relative -mx-6 rotate-[-1.4deg] scale-[1.03] overflow-hidden border-y border-ink/15 bg-zred py-4 shadow-[0_18px_40px_-24px_rgba(226,55,68,0.7)] sm:py-5">
        <div className="marquee-track">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </section>
  )
}
