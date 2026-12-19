import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { LIFESTYLE } from '../data/product'
import Reveal from './ui/Reveal'
import ResponsiveImage from './ui/ResponsiveImage'

export default function Lifestyle() {
  return (
    <section id="moments" aria-labelledby="moments-heading" className="relative overflow-hidden bg-paper text-ink">
      <div className="container-x section-pad">
        {/* Header */}
        <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-ink/45">
              <span className="h-px w-7 bg-zred" aria-hidden="true" />
              Lifestyle / Four Moments
            </p>
            <h2 id="moments-heading" className="h2-display mt-5 max-w-[12ch] font-display font-extrabold uppercase">
              Made for every <span className="text-zred">moment.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-7 text-ink/60 lg:pb-2 lg:text-base lg:leading-8">
              From the first meeting of the day to the last set at the gym — ZORMOS moves at your pace, keeping
              every sip exactly how you like it.
            </p>
          </Reveal>
        </div>

        {/* Staggered editorial grid */}
        <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-2 lg:gap-5">
          {LIFESTYLE.map((item, index) => {
            const Icon = item.icon
            const staggered = index === 1

            return (
              <Reveal
                key={item.id}
                delay={index % 2 === 0 ? 0 : 0.1}
                className={staggered ? 'lg:mt-14' : ''}
              >
                <a
                  href="#buy"
                  aria-label={`${item.title}: ${item.description} Explore ZORMOS.`}
                  className="group relative block h-[440px] overflow-hidden rounded-[28px] bg-ink text-white shadow-[0_30px_70px_-40px_rgba(17,17,17,0.55)] sm:h-[520px] lg:h-[610px]"
                >
                  <ResponsiveImage
                    name={item.image}
                    width="900"
                    height="1125"
                    sizes="(max-width: 767px) 94vw, (max-width: 1023px) 46vw, 46vw"
                    alt={item.alt}
                    style={{ objectPosition: item.position }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />

                  {/* Legibility overlays */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/25 transition-opacity duration-500 group-hover:from-black/95"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-zred/0 mix-blend-multiply transition-colors duration-500 group-hover:bg-zred/20"
                    aria-hidden="true"
                  />

                  {/* Top row */}
                  <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 p-5 sm:p-6">
                    <span className="inline-flex items-center gap-2 rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/85">
                      <Icon size={13} strokeWidth={2} className="text-zred" aria-hidden="true" />
                      Moment {item.number}
                    </span>
                    <span
                      className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/[0.07] text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-ink"
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={18} strokeWidth={2} />
                    </span>
                  </div>

                  {/* Bottom copy */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 lg:p-9">
                    <p className="flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/65">
                      <span className="h-px w-6 bg-zred" aria-hidden="true" />
                      {item.number} / {item.title}
                    </p>
                    <h3 className="mt-3 font-display text-[2.5rem] font-extrabold uppercase leading-[0.9] tracking-[-0.05em] text-shadow-deep sm:text-[3rem] lg:text-[3.35rem]">
                      {item.title}
                      <span className="text-zred">.</span>
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-white/75 sm:text-[15px] sm:leading-7">
                      {item.description}
                    </p>
                    <span
                      className="mt-5 block h-0.5 w-10 rounded-full bg-zred transition-all duration-500 group-hover:w-24"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center lg:mt-16">
            <p className="font-display text-lg font-semibold tracking-[-0.025em] sm:text-xl">
              One bottle. Whatever the day throws at it.
            </p>
            <a
              href="#buy"
              className="group inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:text-zred"
            >
              Make it yours
              <ArrowRight
                size={15}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
