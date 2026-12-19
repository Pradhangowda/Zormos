import { motion } from 'framer-motion'
import { ArrowUpRight, Flame, Info, Snowflake } from 'lucide-react'
import { SPECS } from '../data/product'
import Reveal from './ui/Reveal'
import ResponsiveImage from './ui/ResponsiveImage'

export default function Specs() {
  return (
    <section
      id="specs"
      aria-labelledby="specs-heading"
      className="grain relative overflow-hidden bg-[#09090a] text-white"
    >
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(226,55,68,0.16),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 grid-lines-dark opacity-50 [mask-image:radial-gradient(ellipse_at_60%_30%,black,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="container-x section-pad relative z-10">
        {/* Header */}
        <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-zred">
              <span className="h-px w-7 bg-zred" aria-hidden="true" />
              Technical Specifications / ZM—01
            </p>
            <h2 id="specs-heading" className="h2-display mt-5 max-w-[12ch] font-display font-extrabold uppercase">
              Good looks. <span className="text-zred">Serious specs.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-7 text-white/55 lg:pb-2 lg:text-base lg:leading-8">
              Every number here has a job: make your day a little easier and every sip a little better. This is
              ZORMOS, down to the detail.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid items-start gap-8 sm:mt-12 lg:mt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 xl:gap-20">
          {/* Product blueprint visual */}
          <Reveal>
            <div className="relative min-h-[560px] overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0b0e] sm:min-h-[620px] lg:sticky lg:top-28 lg:min-h-[660px]">
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(226,55,68,0.3),rgba(226,55,68,0.05)_44%,transparent_70%)]"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 grid-lines-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
                aria-hidden="true"
              />
              <div
                className="absolute left-1/2 top-[44%] aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
                aria-hidden="true"
              />
              <div
                className="absolute left-1/2 top-[44%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.09] animate-spin-slow"
                aria-hidden="true"
              />

              {/* Top HUD */}
              <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 p-5 sm:p-6">
                <span className="rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
                  ZORMOS / Side Profile
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">ZM—01</span>
              </div>

              <ResponsiveImage
                name="side"
                width="1024"
                height="1536"
                sizes="(max-width: 1023px) 88vw, 42vw"
                alt="Side profile of the ZORMOS smart thermos showing its matte black body and red accent rings"
                className="absolute inset-0 h-full w-full px-5 pb-36 pt-16 object-contain object-center mix-blend-lighten sm:px-10 sm:pb-40 sm:pt-16"
              />

              {/* Thermal endurance panel */}
              <div className="absolute inset-x-4 bottom-4 z-20 rounded-[24px] glass-dark p-4 sm:inset-x-5 sm:bottom-5 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow text-[9px] text-white/45">Thermal endurance</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">Retention window</p>
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-[13px] font-semibold text-white/80">
                        <Snowflake size={14} strokeWidth={2} className="text-sky-300" aria-hidden="true" />
                        Cold retention
                      </span>
                      <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-white">24H</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                        className="block h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-200"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-[13px] font-semibold text-white/80">
                        <Flame size={14} strokeWidth={2} className="text-orange-300" aria-hidden="true" />
                        Hot retention
                      </span>
                      <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-white">12H</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: '50%' }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="block h-full rounded-full bg-gradient-to-r from-zred to-orange-300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Specification sheet */}
          <Reveal delay={0.1}>
            <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
              <p className="eyebrow text-white/40">Specification sheet</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">7 essentials</p>
            </div>

            <dl>
              {SPECS.map((spec, index) => (
                <div
                  key={spec.label}
                  className="group grid grid-cols-[30px_minmax(0,0.72fr)_minmax(0,1.28fr)] items-baseline gap-x-3 gap-y-1 border-b border-white/10 py-5 transition-colors duration-300 hover:bg-white/[0.025] sm:grid-cols-[44px_minmax(0,0.7fr)_minmax(0,1.3fr)] sm:gap-x-4 sm:py-6"
                >
                  <span className="font-mono text-[10px] leading-5 text-zred" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <dt className="font-mono text-[10px] uppercase leading-5 tracking-[0.15em] text-white/40 sm:text-[11px]">
                    {spec.label}
                  </dt>
                  <dd className="font-display text-[15px] font-semibold leading-6 tracking-[-0.015em] text-white sm:text-[17px]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 flex items-start gap-2.5 text-xs leading-5 text-white/35">
              <Info size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-white/30" aria-hidden="true" />
              Retention performance varies with starting temperature, fill level and ambient conditions.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#buy" className="btn btn-primary group w-full xs:w-auto">
                Buy ZORMOS
                <ArrowUpRight
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <p className="text-xs leading-5 text-white/40">
                Launch Edition
                <span className="mx-1.5 text-white/20" aria-hidden="true">
                  /
                </span>
                Matte Black
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
