import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Coffee, Flame, Snowflake } from 'lucide-react'
import Reveal from './ui/Reveal'
import ResponsiveImage from './ui/ResponsiveImage'

function HotProblemVisual() {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.045] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow text-[9px] text-white/40">Fresh pour</p>
          <p className="mt-2 font-display text-[2.1rem] font-bold leading-none tracking-[-0.04em] text-white sm:text-[2.5rem]">
            78<span className="ml-0.5 align-top font-sans text-base font-semibold text-white/45">°C</span>
          </p>
        </div>

        <div className="flex items-end gap-1.5 pt-2" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              className="block h-7 w-1.5 rounded-full bg-white/35"
              animate={{ y: [0, -6, 0], opacity: [0.2, 0.65, 0.2] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.28, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="text-right">
          <p className="eyebrow text-[9px] text-white/40">Before you finish</p>
          <p className="mt-2 font-display text-[2.1rem] font-bold leading-none tracking-[-0.04em] text-white/30 sm:text-[2.5rem]">
            34<span className="ml-0.5 align-top font-sans text-base font-semibold text-white/25">°C</span>
          </p>
        </div>
      </div>

      <div className="relative mt-5 h-2 rounded-full bg-white/10">
        <div className="absolute inset-y-0 left-0 w-[74%] rounded-full bg-gradient-to-r from-zred via-orange-400 to-sky-400/70" />
        <motion.span
          className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-ink bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.25)]"
          animate={{ left: ['0%', '70%'] }}
          transition={{ duration: 3.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
      </div>
      <div className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
        <span>Poured hot</span>
        <span>Gone cold</span>
      </div>
    </div>
  )
}

function ColdProblemVisual() {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-ink/[0.07] bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-sky-200/50 blur-3xl" aria-hidden="true" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow text-[9px] text-ink/40">Freshly chilled</p>
          <p className="mt-2 font-display text-[2.1rem] font-bold leading-none tracking-[-0.04em] text-ink sm:text-[2.5rem]">
            06<span className="ml-0.5 align-top font-sans text-base font-semibold text-ink/45">°C</span>
          </p>
        </div>

        <motion.span
          className="mt-1 grid h-9 w-9 place-items-center rounded-full bg-white text-sky-500 shadow-soft"
          animate={{ rotate: [0, 12, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <Snowflake size={18} strokeWidth={2} />
        </motion.span>

        <div className="text-right">
          <p className="eyebrow text-[9px] text-ink/40">Before you finish</p>
          <p className="mt-2 font-display text-[2.1rem] font-bold leading-none tracking-[-0.04em] text-ink/25 sm:text-[2.5rem]">
            16<span className="ml-0.5 align-top font-sans text-base font-semibold text-ink/20">°C</span>
          </p>
        </div>
      </div>

      <div className="relative mt-5 h-2 rounded-full bg-ink/[0.07]">
        <div className="absolute inset-y-0 left-0 w-[74%] rounded-full bg-gradient-to-r from-sky-500 via-blue-300 to-orange-300" />
        <motion.span
          className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-[3px] border-white bg-sky-500 shadow-[0_0_0_1px_rgba(17,17,17,0.12)]"
          animate={{ left: ['0%', '70%'] }}
          transition={{ duration: 3.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
      </div>
      <div className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-ink/40">
        <span>Chilled</span>
        <span>Warm &amp; flat</span>
      </div>
    </div>
  )
}

const MODES = {
  hot: {
    label: 'Hot · 12H',
    retention: 'Hot retention',
    duration: 'Up to 12 hours',
    note: 'Your coffee stays hot well past the last meeting.',
    icon: Flame,
    pill: 'text-orange-200',
    iconBg: 'bg-zred text-white',
    glow: 'bg-[radial-gradient(circle_at_50%_72%,rgba(226,55,68,0.55),rgba(226,55,68,0.1)_42%,transparent_68%)]',
  },
  cold: {
    label: 'Cold · 24H',
    retention: 'Cold retention',
    duration: 'Up to 24 hours',
    note: 'Your hydration stays refreshing from first sip to last.',
    icon: Snowflake,
    pill: 'text-sky-200',
    iconBg: 'bg-sky-400 text-ink',
    glow: 'bg-[radial-gradient(circle_at_50%_72%,rgba(56,189,248,0.42),rgba(56,189,248,0.08)_42%,transparent_68%)]',
  },
}

export default function ProblemSolution() {
  const [mode, setMode] = useState('hot')
  const activeMode = MODES[mode]
  const ModeIcon = activeMode.icon

  return (
    <section id="overview" aria-labelledby="overview-heading" className="relative overflow-hidden bg-mist text-ink">
      <div className="container-x section-pad !pt-14 sm:!pt-16 lg:!pt-24">
        <div className="grid gap-7 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-ink/45">
              <span className="h-px w-7 bg-zred" aria-hidden="true" />
              The Daily Compromise
            </p>
            <h2
              id="overview-heading"
              className="h2-display mt-5 max-w-[14ch] font-display font-extrabold uppercase"
            >
              Why settle for the <span className="text-zred">wrong temperature?</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-7 text-ink/60 lg:pb-2 lg:text-base lg:leading-8">
              A great drink is about more than flavour. It is about temperature — and ordinary flasks ask you to
              compromise on both. ZORMOS was engineered to end that trade-off.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:mt-16 lg:gap-5">
          <Reveal>
            <article className="grain relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-[32px] bg-ink p-7 text-white sm:p-9 lg:p-10">
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-zred/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center justify-between gap-4">
                <p className="eyebrow text-white/45">Problem 01 — Hot drinks</p>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-zred text-white shadow-[0_14px_34px_-14px_rgba(226,55,68,0.9)]">
                  <Coffee size={21} strokeWidth={1.9} aria-hidden="true" />
                </span>
              </div>

              <h3 className="relative z-10 mt-8 max-w-[14ch] font-display text-[1.85rem] font-bold leading-[1.07] tracking-[-0.04em] sm:text-[2.2rem] lg:text-[2.55rem]">
                Your coffee gets cold before you finish it.
              </h3>
              <p className="relative z-10 mt-4 max-w-sm text-sm leading-6 text-white/50">
                That first perfect sip should not be the only one. Every minute counts — and ordinary flasks lose
                the plot.
              </p>

              <div className="relative z-10 mt-auto pt-8">
                <HotProblemVisual />
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-[32px] border border-ink/[0.06] bg-white p-7 text-ink shadow-card sm:p-9 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-ink/45">Problem 02 — Cold drinks</p>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-sky-300">
                  <Snowflake size={21} strokeWidth={1.9} aria-hidden="true" />
                </span>
              </div>

              <h3 className="mt-8 max-w-[14ch] font-display text-[1.85rem] font-bold leading-[1.07] tracking-[-0.04em] sm:text-[2.2rem] lg:text-[2.55rem]">
                Your refreshing drink loses its chill too quickly.
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-6 text-ink/55">
                Warm, flat and far from refreshing. Nothing kills a good day quite like a drink that gave up before
                you did.
              </p>

              <div className="mt-auto pt-8">
                <ColdProblemVisual />
              </div>
            </article>
          </Reveal>
        </div>

        {/* The ZORMOS answer */}
        <Reveal delay={0.08} className="mt-4 sm:mt-5">
          <div className="grain relative overflow-hidden rounded-[34px] bg-ink text-white sm:rounded-[40px]">
            <div
              className="pointer-events-none absolute inset-0 grid-lines-dark opacity-50 [mask-image:linear-gradient(to_right,transparent,black_40%,black)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-24 bottom-[-35%] h-[420px] w-[420px] rounded-full bg-zred/20 blur-[90px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid lg:grid-cols-[1.08fr_0.92fr]">
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-16">
                <p className="eyebrow flex items-center gap-3 text-zred">
                  <span className="h-px w-7 bg-zred" aria-hidden="true" />
                  The ZORMOS Answer
                </p>

                <h3 className="mt-5 max-w-[13ch] font-display text-[clamp(2rem,4vw,3.6rem)] font-extrabold leading-[0.99] tracking-[-0.05em]">
                  One smart bottle. Two temperature experiences.{' '}
                  <span className="text-zred">Zero compromises.</span>
                </h3>

                <p className="mt-5 max-w-lg text-[15px] leading-7 text-white/55">
                  Hot when you want it hot. Cold when you want it cold. ZORMOS adapts to your day — not the other way
                  around.
                </p>

                <div className="mt-8 max-w-lg">
                  <div
                    role="group"
                    aria-label="Choose a temperature experience"
                    className="inline-flex rounded-full border border-white/10 bg-white/[0.05] p-1.5 backdrop-blur-md"
                  >
                    {Object.entries(MODES).map(([key, item]) => {
                      const Icon = item.icon
                      const selected = mode === key
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setMode(key)}
                          className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 sm:px-5 sm:text-xs ${
                            selected ? 'text-white' : 'text-white/55 hover:text-white'
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="solution-mode-pill"
                              className="absolute inset-0 rounded-full bg-zred"
                              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                            />
                          )}
                          <Icon size={14} strokeWidth={2.2} className="relative z-10" aria-hidden="true" />
                          <span className="relative z-10">{item.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div
                    aria-live="polite"
                    className="mt-4 flex items-center gap-4 rounded-[22px] glass-dark px-5 py-4"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={mode}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="w-full"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="eyebrow text-[9px] text-white/40">{activeMode.retention}</p>
                            <p className="mt-1.5 font-display text-xl font-bold tracking-[-0.03em] text-white sm:text-2xl">
                              {activeMode.duration}
                            </p>
                          </div>
                          <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${activeMode.iconBg}`}>
                            <ModeIcon size={19} strokeWidth={2} aria-hidden="true" />
                          </span>
                        </div>
                        <p className="mt-3 text-xs leading-5 text-white/55">{activeMode.note}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[350px] overflow-hidden sm:min-h-[420px] lg:min-h-[590px]">
                <div className="absolute inset-0 bg-[#09090a]" aria-hidden="true" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className={`absolute inset-0 ${activeMode.glow}`}
                    aria-hidden="true"
                  />
                </AnimatePresence>

                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
                  aria-hidden="true"
                />
                <ResponsiveImage
                  name="side"
                  width="1024"
                  height="1536"
                  sizes="(max-width: 1023px) 80vw, 38vw"
                  alt="Side profile of the ZORMOS smart thermos in matte black"
                  className="absolute inset-0 z-10 h-full w-full scale-[1.08] object-contain object-center mix-blend-lighten [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
                />

                <div
                  className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-5 sm:p-7"
                  aria-hidden="true"
                >
                  <span className="rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
                    ZORMOS / Side Profile
                  </span>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] ${activeMode.pill}`}
                  >
                    <ModeIcon size={13} strokeWidth={2.2} />
                    {mode === 'hot' ? '12H Hot' : '24H Cold'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
