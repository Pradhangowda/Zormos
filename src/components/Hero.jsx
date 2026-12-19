import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Flame, Snowflake, Thermometer } from 'lucide-react'
import { HERO_STATS } from '../data/product'
import ResponsiveImage from './ui/ResponsiveImage'

const EASE = [0.22, 1, 0.36, 1]

const parentVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

const lineMask = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 0.95, ease: EASE } },
}

export default function Hero() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })

  const productY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 110])
  const contentY = useTransform(scrollYProgress, [0, 0.9], [0, reduceMotion ? 0 : -46])
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 80])

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#080809] text-white"
    >
      {/* Ambient backdrop */}
      <motion.div style={{ y: backdropY }} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-lines-dark opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_64%_44%,black,transparent_76%)]" />
        <div className="absolute -right-[32%] top-[6%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(226,55,68,0.38),rgba(226,55,68,0.08)_44%,transparent_70%)] blur-2xl sm:-right-[18%] sm:h-[700px] sm:w-[700px] lg:right-[-8%] lg:top-[2%] lg:h-[820px] lg:w-[820px]" />
        <div className="absolute -left-[25%] bottom-[-18%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08),transparent_66%)] blur-2xl lg:h-[640px] lg:w-[640px]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#080809] via-[#080809]/60 to-transparent" />
      </motion.div>

      <div className="container-x relative z-10 flex flex-1 flex-col pb-7 pt-[116px] sm:pt-[132px] lg:pb-9 lg:pt-[144px]">
        <div className="grid flex-1 items-center gap-5 lg:grid-cols-[1.04fr_0.96fr] lg:gap-2">
          {/* Copy */}
          <motion.div
            style={{ y: contentY }}
            variants={parentVariants}
            initial="hidden"
            animate="show"
            className="relative z-20 max-w-[700px]"
          >
            <motion.div variants={fadeUp} className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-3 lg:mb-8">
              <span className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-zred" aria-hidden="true" />
                <span className="eyebrow text-white/65">ZORMOS / SMART THERMOS</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-zred opacity-70 hotspot-ring" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-zred" />
                </span>
                Launch Edition
              </span>
            </motion.div>

            <h1
              id="hero-heading"
              className="hero-headline font-display font-extrabold uppercase text-white [text-wrap:balance]"
            >
              <span className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <motion.span variants={lineMask} className="block">
                  One Bottle.
                </motion.span>
              </span>
              <span className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <motion.span variants={lineMask} className="block">
                  Every
                </motion.span>
              </span>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={lineMask} className="block">
                  Temperature<span className="text-zred">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-[35rem] text-[15px] leading-7 text-white/[0.62] sm:text-base sm:leading-7 lg:mt-7 lg:text-[17px] lg:leading-8"
            >
              Meet ZORMOS by Zomato. The smart thermos designed to keep your drinks exactly the way you like
              them.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 xs:flex-row xs:items-center lg:mt-9">
              <a href="#explore" className="btn btn-primary group w-full xs:w-auto">
                Explore ZORMOS
                <ArrowDown
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
              <a href="#buy" className="btn btn-outline-light group w-full xs:w-auto">
                Buy Now
                <ArrowUpRight
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>

            <motion.p variants={fadeUp} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/40">
              <span>Hot for 12 hours.</span>
              <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
              <span>Cold for 24 hours.</span>
              <span className="h-1 w-1 rounded-full bg-white/25 hidden xs:block" aria-hidden="true" />
              <span className="hidden xs:inline">Smarter than your average flask.</span>
            </motion.p>
          </motion.div>

          {/* Product */}
          <motion.div
            style={{ y: productY }}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
            className="relative mx-auto w-full max-w-[335px] xs:max-w-[370px] sm:max-w-[420px] lg:max-w-[500px] xl:max-w-[560px]"
          >
            {/* Halo + orbit rings */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-1/2 aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
              <div className="absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.1] animate-spin-slow" />
              <div className="absolute left-1/2 top-[58%] h-[62%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zred/25 blur-[64px]" />
              <div className="absolute left-1/2 top-[24%] h-2.5 w-2.5 -translate-x-[143px] rounded-full bg-zred shadow-[0_0_20px_4px_rgba(226,55,68,0.7)] sm:-translate-x-[190px]" />
              <div className="absolute left-1/2 top-[72%] h-1.5 w-1.5 translate-x-[130px] rounded-full bg-white/70 shadow-[0_0_16px_3px_rgba(255,255,255,0.4)] sm:translate-x-[172px]" />
            </div>

            <div className="relative z-10 mx-auto aspect-[2/3] w-[76%] animate-float xs:w-[78%]">
              <ResponsiveImage
                name="hero"
                priority
                width="1024"
                height="1536"
                sizes="(max-width: 639px) 62vw, (max-width: 1023px) 340px, 430px"
                alt="ZORMOS smart thermos flask in matte black with a digital temperature display showing 52 degrees and red accent rings"
                className="h-full w-full object-contain mix-blend-lighten [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
              />
            </div>

            {/* Floating UI chips */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
              className="absolute left-0 top-[13%] z-20 flex items-center gap-3 rounded-2xl glass-dark px-3.5 py-3 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] sm:left-[-4%] lg:left-[-9%]"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-zred text-white">
                <Thermometer size={17} strokeWidth={2} aria-hidden="true" />
              </span>
              <span>
                <span className="eyebrow block text-[9px] text-white/45">Live temperature</span>
                <span className="mt-1 flex items-baseline gap-1.5 font-display text-xl font-bold leading-none tracking-tight">
                  52°C
                  <span className="h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-zred" aria-hidden="true" />
                </span>
              </span>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 1, ease: EASE }}
              className="absolute bottom-[13%] right-[-1%] z-20 w-[132px] rounded-2xl glass-dark p-3.5 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] sm:right-[-3%] sm:w-[146px] lg:right-[-5%]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-200">
                  <Snowflake size={13} strokeWidth={2} aria-hidden="true" />
                  Cold
                </span>
                <span className="font-display text-[15px] font-bold leading-none text-white">24H</span>
              </div>
              <div className="my-2.5 h-px bg-white/10" aria-hidden="true" />
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-orange-200">
                  <Flame size={13} strokeWidth={2} aria-hidden="true" />
                  Hot
                </span>
                <span className="font-display text-[15px] font-bold leading-none text-white">12H</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Hero stats */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          className="relative z-10 mt-8 border-t border-white/10 pt-5 sm:mt-6 lg:mt-4 lg:pt-6"
        >
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-white/10">
            {HERO_STATS.map((stat, index) => (
              <div key={stat.label} className={`md:px-7 ${index === 0 ? 'md:pl-0' : ''} ${index === 3 ? 'md:pr-0' : ''}`}>
                <dt className="eyebrow text-[9px] text-white/40 sm:text-[10px]">{stat.label}</dt>
                <dd
                  className={`mt-1.5 font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.04em] sm:text-[2rem] ${
                    stat.value === 'LIVE' ? 'text-zred' : 'text-white'
                  }`}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
