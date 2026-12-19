import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FEATURES } from '../data/product'
import useMediaQuery from '../hooks/useMediaQuery'
import Reveal from './ui/Reveal'
import ResponsiveImage from './ui/ResponsiveImage'

const TINTS = {
  neutral: {
    glow: 'bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.13),transparent_60%)]',
    accent: 'text-white',
  },
  red: {
    glow: 'bg-[radial-gradient(circle_at_52%_58%,rgba(226,55,68,0.36),transparent_62%)]',
    accent: 'text-zred',
  },
  cold: {
    glow: 'bg-[radial-gradient(circle_at_50%_68%,rgba(56,189,248,0.4),transparent_62%)]',
    accent: 'text-sky-200',
  },
  hot: {
    glow: 'bg-[radial-gradient(circle_at_50%_68%,rgba(226,55,68,0.5),transparent_64%)]',
    accent: 'text-orange-200',
  },
}

function FeatureStage({ feature, className = '' }) {
  const { visual } = feature
  const Icon = feature.icon
  const tint = TINTS[visual.tint] || TINTS.neutral

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[30px] border border-white/10 bg-[#070708] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.9)] sm:rounded-[36px] ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={feature.id}
          initial={{ opacity: 0, scale: 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-[#070708]" aria-hidden="true" />
          <div className={`absolute inset-0 ${tint.glow}`} aria-hidden="true" />
          <div
            className="absolute inset-0 grid-lines-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
            aria-hidden="true"
          />

          <ResponsiveImage
            name={visual.image}
            width="1024"
            height="1536"
            sizes="(max-width: 1023px) 92vw, 48vw"
            alt={visual.alt}
            className={
              visual.mode === 'cover'
                ? 'absolute inset-0 h-full w-full object-cover object-center'
                : 'absolute inset-0 h-full w-full translate-x-[6%] object-contain object-center mix-blend-lighten [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)] [mask-repeat:no-repeat]'
            }
          />

          {/* Soft vignette for HUD legibility */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708]/45"
            aria-hidden="true"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 p-5 sm:p-6">
        <span className="inline-flex items-center gap-2 rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-zred" aria-hidden="true" />
          {visual.hud}
        </span>
        <span className="hidden rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55 xs:inline-flex">
          {feature.number} / 04
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div className="rounded-[24px] glass-dark px-5 py-4">
          <p className="font-display text-[2.3rem] font-extrabold leading-none tracking-[-0.055em] text-white sm:text-[3rem]">
            {visual.stat}
          </p>
          <p className="eyebrow mt-2 text-[9px] text-white/50">{visual.statLabel}</p>
        </div>
        <span
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md ${tint.accent}`}
          aria-hidden="true"
        >
          <Icon size={21} strokeWidth={1.8} />
        </span>
      </div>
    </div>
  )
}

function FeatureList({ activeIndex, onSelect }) {
  return (
    <div className="flex flex-col">
      {FEATURES.map((feature, index) => {
        const Icon = feature.icon
        const isActive = activeIndex === index

        return (
          <div key={feature.id} className="border-b border-white/10">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-expanded={isActive}
              aria-controls={`feature-panel-${feature.id}`}
              className="group flex w-full items-center gap-4 py-5 text-left sm:py-6"
            >
              <span
                className={`w-5 shrink-0 font-mono text-[11px] transition-colors ${
                  isActive ? 'text-zred' : 'text-white/30'
                }`}
              >
                {feature.number}
              </span>
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl border transition-all duration-300 ${
                  isActive
                    ? 'border-zred bg-zred text-white shadow-[0_14px_34px_-14px_rgba(226,55,68,0.9)]'
                    : 'border-white/10 bg-white/[0.035] text-white/55 group-hover:border-white/25 group-hover:text-white'
                }`}
              >
                <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span
                className={`min-w-0 flex-1 font-display text-[15px] font-bold uppercase leading-tight tracking-[-0.01em] transition-colors duration-300 sm:text-[17px] xl:text-[18px] ${
                  isActive ? 'text-white' : 'text-white/50 group-hover:text-white/85'
                }`}
              >
                {feature.title}
              </span>
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                  isActive
                    ? 'rotate-45 border-zred bg-zred text-white'
                    : 'border-white/15 text-white/45 group-hover:border-white/35 group-hover:text-white'
                }`}
                aria-hidden="true"
              >
                <Plus size={14} strokeWidth={2.2} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  id={`feature-panel-${feature.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pl-[84px] pr-2 sm:pl-[88px] sm:pr-8">
                    <p className="max-w-md text-sm leading-6 text-white/60 sm:text-[15px] sm:leading-7">
                      {feature.description}
                    </p>
                    <div className="mt-4 h-0.5 w-full max-w-[260px] overflow-hidden rounded-full bg-white/[0.08]">
                      <motion.span
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
                        className="block h-full rounded-full bg-zred"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const activeFeature = FEATURES[activeIndex]

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="grain relative overflow-hidden bg-[#09090a] text-white"
    >
      <div className="container-x section-pad relative z-10">
        {/* Header */}
        <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-zred">
              <span className="h-px w-7 bg-zred" aria-hidden="true" />
              The ZORMOS Edge
            </p>
            <h2 id="features-heading" className="h2-display mt-5 max-w-[12ch] font-display font-extrabold uppercase">
              Small bottle. <span className="text-zred">Big intelligence.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-7 text-white/55 lg:pb-2 lg:text-base lg:leading-8">
              Four breakthroughs, seamlessly built into one beautifully simple flask. Explore what makes ZORMOS so
              much more than a thermos.
            </p>
            <p className="eyebrow mt-5 hidden items-center gap-2 text-white/35 lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-zred" aria-hidden="true" />
              Select a feature to explore
            </p>
          </Reveal>
        </div>

        {/* Mobile & tablet: stage, tabs, full feature cards */}
        {!isDesktop && (
          <div className="mt-10 sm:mt-12">
            <FeatureStage feature={activeFeature} className="h-[380px] xs:h-[450px] sm:h-[540px]" />

            <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Choose a feature to preview">
              {FEATURES.map((feature, index) => {
                const isActive = activeIndex === index
                return (
                  <button
                    key={feature.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`rounded-2xl border px-2 py-3 text-center transition-all duration-300 ${
                      isActive
                        ? 'border-zred bg-zred text-white'
                        : 'border-white/10 bg-white/[0.035] text-white/55 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className={`block font-mono text-[9px] ${isActive ? 'text-white/70' : 'text-white/35'}`}>
                      {feature.number}
                    </span>
                    <span className="mt-1 block font-display text-[11px] font-bold uppercase leading-tight tracking-[-0.01em] xs:text-xs">
                      {feature.shortTitle}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon
                const isActive = activeIndex === index
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={`rounded-[24px] border p-5 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-zred/60 bg-zred/[0.09]'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl border ${
                          isActive
                            ? 'border-zred bg-zred text-white'
                            : 'border-white/10 bg-white/[0.04] text-white/65'
                        }`}
                      >
                        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className={`font-mono text-[10px] ${isActive ? 'text-zred' : 'text-white/30'}`}>
                        {feature.number}
                      </span>
                    </span>
                    <span className="mt-4 block font-display text-[15px] font-bold uppercase leading-snug tracking-[-0.015em] text-white">
                      {feature.title}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-white/55">{feature.description}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Desktop: interactive split */}
        {isDesktop && (
          <div className="mt-12 grid grid-cols-[0.88fr_1.12fr] items-start gap-12 lg:mt-16 xl:gap-20">
            <Reveal>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <p className="eyebrow text-white/35">Four breakthroughs</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                  {String(activeIndex + 1).padStart(2, '0')} / 04
                </p>
              </div>
              <FeatureList activeIndex={activeIndex} onSelect={setActiveIndex} />
              <p className="mt-6 max-w-sm text-sm leading-6 text-white/35">
                Every detail is tuned to feel effortless — so the technology fades into the background and your
                drink takes centre stage.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="sticky top-28">
              <FeatureStage feature={activeFeature} className="h-[620px]" />
            </Reveal>
          </div>
        )}
      </div>
    </section>
  )
}
