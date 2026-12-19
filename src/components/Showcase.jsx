import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MoveHorizontal, RotateCw } from 'lucide-react'
import { SHOWCASE_VIEWS } from '../data/product'
import useMediaQuery from '../hooks/useMediaQuery'
import Reveal from './ui/Reveal'
import ResponsiveImage from './ui/ResponsiveImage'

const EASE = [0.22, 1, 0.36, 1]

const STAGE_GLOWS = {
  front: 'bg-[radial-gradient(ellipse_at_50%_56%,rgba(226,55,68,0.36),rgba(226,55,68,0.06)_42%,transparent_70%)]',
  side: 'bg-[radial-gradient(ellipse_at_50%_56%,rgba(226,55,68,0.27),rgba(255,255,255,0.05)_44%,transparent_70%)]',
  display: 'bg-[radial-gradient(ellipse_at_50%_46%,rgba(226,55,68,0.36),rgba(255,255,255,0.04)_45%,transparent_70%)]',
  power: 'bg-[radial-gradient(ellipse_at_50%_68%,rgba(226,55,68,0.34),transparent_68%)]',
}

export default function Showcase() {
  const [viewIndex, setViewIndex] = useState(0)
  const [activeHotspotId, setActiveHotspotId] = useState(SHOWCASE_VIEWS[0].hotspots[0].id)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const view = SHOWCASE_VIEWS[viewIndex]
  const activeHotspot = view.hotspots.find((spot) => spot.id === activeHotspotId) || view.hotspots[0]

  const goToView = useCallback((nextIndex) => {
    const total = SHOWCASE_VIEWS.length
    const safeIndex = ((nextIndex % total) + total) % total
    setViewIndex(safeIndex)
    setActiveHotspotId(SHOWCASE_VIEWS[safeIndex].hotspots[0].id)
  }, [])

  const goPrev = () => goToView(viewIndex - 1)
  const goNext = () => goToView(viewIndex + 1)

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -46 || info.velocity.x < -420) goNext()
    else if (info.offset.x > 46 || info.velocity.x > 420) goPrev()
  }

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="relative overflow-hidden bg-[#F1F0EC] text-ink"
    >
      <div className="container-x section-pad relative z-10">
        {/* Header */}
        <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-ink/45">
              <span className="h-px w-7 bg-zred" aria-hidden="true" />
              360° Product Tour
            </p>
            <h2 id="explore-heading" className="h2-display mt-5 max-w-[12ch] font-display font-extrabold uppercase">
              Every angle. <span className="text-zred">Engineered.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-7 text-ink/60 lg:pb-2 lg:text-base lg:leading-8">
              Turn it, tap it, look closer. Rotate ZORMOS, switch between views and discover the details that make
              every sip smarter.
            </p>
          </Reveal>
        </div>

        {/* Interactive stage */}
        <Reveal delay={0.08} className="mt-10 sm:mt-12 lg:mt-14">
          <div className="grain relative overflow-hidden rounded-[30px] bg-[#080809] text-white shadow-[0_40px_100px_-48px_rgba(17,17,17,0.65)] sm:rounded-[38px]">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_420px]">
              {/* Left: product stage */}
              <div className="relative flex min-h-[540px] flex-col overflow-hidden sm:min-h-[640px] lg:min-h-[690px]">
                {/* Backdrop */}
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={view.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className={`absolute inset-0 ${STAGE_GLOWS[view.id]}`}
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 grid-lines-dark opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
                  <div className="absolute left-1/2 top-1/2 aspect-square w-[88%] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]" />
                  <div className="absolute left-1/2 top-1/2 aspect-square w-[72%] max-w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.1] animate-spin-slow" />
                </div>

                {/* Top HUD */}
                <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 p-5 sm:p-6 lg:p-7">
                  <span className="inline-flex items-center gap-2 rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/75">
                    <RotateCw size={13} strokeWidth={2} aria-hidden="true" className="text-zred" />
                    360° Product Tour
                  </span>
                  <span className="rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                    View {view.number} / 04
                  </span>
                </div>

                {/* Rotating product */}
                <div className="relative z-10 flex flex-1 items-center justify-center px-5 pb-24 pt-24 sm:px-10 sm:pb-28">
                  <div
                    className="relative max-w-full shrink-0"
                    style={{
                      width: view.square ? 'min(100%, 500px)' : 'min(100%, 360px)',
                      aspectRatio: view.square ? '1 / 1' : '2 / 3',
                    }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={view.id}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.025 }}
                        transition={{ duration: 0.32, ease: EASE }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.16}
                        dragSnapToOrigin
                        dragMomentum={false}
                        onDragEnd={handleDragEnd}
                        className="absolute inset-0 z-10 cursor-grab touch-pan-y active:cursor-grabbing"
                        aria-label={`${view.title} view. Drag left or right to rotate the product.`}
                      >
                        <div className="relative h-full w-full overflow-hidden rounded-[26px] border border-white/10 bg-[#0a0a0c] shadow-[0_36px_90px_-36px_rgba(0,0,0,0.95)] sm:rounded-[32px]">
                          <ResponsiveImage
                            name={view.image}
                            width={view.square ? '960' : '1024'}
                            height={view.square ? '960' : '1536'}
                            sizes={view.square ? '(max-width: 1023px) 86vw, 500px' : '(max-width: 1023px) 72vw, 360px'}
                            alt={view.alt}
                            className="pointer-events-none h-full w-full select-none object-cover mix-blend-lighten"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 rounded-[26px] shadow-[inset_0_0_80px_30px_rgba(4,4,5,0.6)] sm:rounded-[32px]"
                            aria-hidden="true"
                          />
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Hotspots */}
                    <div className="pointer-events-none absolute inset-0 z-20">
                      {view.hotspots.map((spot, index) => {
                        const isActive = spot.id === activeHotspot.id
                        const labelOnLeft = spot.x < 50
                        return (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => setActiveHotspotId(spot.id)}
                            aria-label={`Hotspot ${index + 1}: ${spot.title}`}
                            aria-pressed={isActive}
                            className="group pointer-events-auto absolute z-20 -translate-x-1/2 -translate-y-1/2 before:absolute before:-inset-2 before:content-['']"
                            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                          >
                            <span
                              className={`relative grid h-8 w-8 place-items-center rounded-full border backdrop-blur-md transition-all duration-300 ${
                                isActive
                                  ? 'scale-110 border-white bg-zred text-white shadow-[0_0_0_6px_rgba(226,55,68,0.22),0_10px_30px_-8px_rgba(226,55,68,0.9)]'
                                  : 'border-white/70 bg-ink/75 text-white group-hover:scale-110 group-hover:border-white group-hover:bg-zred'
                              }`}
                            >
                              {!isActive && (
                                <span
                                  className="hotspot-ring absolute inset-0 rounded-full bg-white/25"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="relative z-10 font-mono text-[10px] font-semibold leading-none">
                                {index + 1}
                              </span>
                            </span>

                            <AnimatePresence>
                              {isActive && isDesktop && (
                                <motion.span
                                  initial={{ opacity: 0, x: labelOnLeft ? 6 : -6 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.22 }}
                                  className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full glass-dark px-3 py-2 font-display text-[10.5px] font-semibold tracking-[-0.01em] text-white shadow-[0_14px_36px_-14px_rgba(0,0,0,0.9)] md:block ${
                                    labelOnLeft ? 'right-full mr-3' : 'left-full ml-3'
                                  }`}
                                >
                                  {spot.title}
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom controls */}
                <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 p-4 sm:p-5 lg:p-6">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous product view"
                      className="grid h-11 w-11 place-items-center rounded-full glass-dark text-white transition-all duration-300 hover:border-white/35 hover:bg-white hover:text-ink"
                    >
                      <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next product view"
                      className="grid h-11 w-11 place-items-center rounded-full glass-dark text-white transition-all duration-300 hover:border-white/35 hover:bg-white hover:text-ink"
                    >
                      <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full glass-dark px-3 py-2.5" aria-hidden="true">
                    {SHOWCASE_VIEWS.map((item, index) => (
                      <span
                        key={item.id}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          index === viewIndex ? 'w-7 bg-zred' : 'w-2.5 bg-white/25'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45 sm:flex">
                    <MoveHorizontal size={14} strokeWidth={2} aria-hidden="true" />
                    {isDesktop ? 'Drag to rotate' : 'Swipe to switch'}
                  </p>
                </div>
              </div>

              {/* Right: detail panel */}
              <div className="relative flex flex-col border-t border-white/10 bg-[#101012] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-8 xl:p-10">
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow text-zred">View {view.number} / 04</p>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                    Tap a hotspot
                  </span>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={view.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="mt-4"
                  >
                    <h3 className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.045em] text-white sm:text-[2.35rem]">
                      {view.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/55">{view.description}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="my-6 h-px bg-white/10" aria-hidden="true" />

                <p className="eyebrow text-white/35">Explore hotspots</p>
                <div className="mt-3 flex flex-col gap-2">
                  {view.hotspots.map((spot, index) => {
                    const isActive = spot.id === activeHotspot.id
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveHotspotId(spot.id)}
                        className={`flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 ${
                          isActive
                            ? 'border-zred/70 bg-zred/10 text-white'
                            : 'border-white/10 bg-white/[0.025] text-white/60 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[10px] font-semibold transition-colors duration-300 ${
                            isActive ? 'bg-zred text-white' : 'bg-white/[0.07] text-white/55'
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span className="font-display text-[13px] font-semibold leading-snug tracking-[-0.005em]">
                          {spot.title}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 min-h-[96px] rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={activeHotspot.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="text-[13px] leading-6 text-white/60"
                    >
                      <span className="font-semibold text-white">{activeHotspot.title}.</span>{' '}
                      {activeHotspot.text}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* View thumbnails */}
                <div className="mt-6 grid grid-cols-4 gap-2.5 lg:mt-auto lg:pt-7">
                  {SHOWCASE_VIEWS.map((item, index) => {
                    const isActive = index === viewIndex
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goToView(index)}
                        aria-label={`Show ${item.title.toLowerCase()} view`}
                        aria-pressed={isActive}
                        className={`group relative h-[76px] overflow-hidden rounded-2xl border bg-[#070708] transition-all duration-300 ${
                          isActive
                            ? 'border-zred ring-2 ring-zred/25'
                            : 'border-white/10 opacity-65 hover:border-white/30 hover:opacity-100'
                        }`}
                      >
                        <ResponsiveImage
                          name={item.image}
                          width={item.square ? '960' : '1024'}
                          height={item.square ? '960' : '1536'}
                          sizes="110px"
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full object-cover object-[50%_32%] transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" aria-hidden="true" />
                        <span className="absolute inset-x-0 bottom-1.5 text-center font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-white">
                          {item.tab}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-ink/40 sm:mt-6">
          Drag to rotate · Tap a hotspot · Switch views
        </p>
      </div>
    </section>
  )
}
