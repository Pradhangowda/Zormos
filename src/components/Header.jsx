import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { NAV_LINKS } from '../data/product'
import { useCart } from '../context/CartContext'
import Logo from './ui/Logo'

const SECTION_IDS = [...NAV_LINKS.map((link) => link.href.slice(1)), 'buy']

export default function Header() {
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const closeMobile = () => setMobileOpen(false)

  const handleMobileNav = (event, href) => {
    event.preventDefault()
    closeMobile()
    window.setTimeout(() => {
      const target = document.querySelector(href)
      if (!target) return
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      window.history.replaceState(null, '', href)
    }, 140)
  }

  const handleMobileBag = () => {
    closeMobile()
    window.setTimeout(() => openCart('bag'), 140)
  }

  const showAnnouncement = !scrolled && !mobileOpen

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <AnimatePresence initial={false}>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 32, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden bg-zred text-white"
          >
            <div className="container-x flex h-8 items-center justify-center gap-3 sm:justify-between">
              <p className="eyebrow text-[9px] tracking-[0.18em] text-white sm:text-[10px]">
                INTRODUCING ZORMOS
                <span className="hidden xs:inline"> · SMART HYDRATION, REDEFINED</span>
              </p>
              <p className="eyebrow hidden text-white/75 sm:block">YOUR TEMPERATURE. YOUR WAY.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`relative z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/10 bg-ink-950/85 backdrop-blur-xl'
            : 'border-b border-white/[0.06] bg-transparent'
        }`}
      >
        <div
          className={`container-x flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'h-[64px]' : 'h-[72px]'
          }`}
        >
          <Logo theme="light" onClick={mobileOpen ? closeMobile : undefined} />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3 py-2 text-[13px] font-semibold transition-colors duration-300 xl:px-4 ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-zred transition-all duration-300 ${
                      isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a href="#buy" className="btn btn-primary group hidden !px-5 !py-2.5 !text-[11px] sm:inline-flex">
              Buy Now
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => openCart('bag')}
              aria-label={`Open shopping bag${count ? `, ${count} item${count > 1 ? 's' : ''}` : ''}`}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all duration-300 hover:border-white/40 hover:bg-white/10"
            >
              <ShoppingBag size={18} strokeWidth={1.8} aria-hidden="true" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-zred px-1 font-mono text-[10px] font-semibold leading-none text-white ring-2 ring-ink-950">
                  {count}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all duration-300 hover:border-white/40 hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink-950 text-white lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_8%,rgba(226,55,68,0.22),transparent_42%)]" />
            <div className="pointer-events-none absolute inset-0 grid-lines-dark opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

            <div className="container-x relative flex min-h-[100svh] flex-col pb-8 pt-[122px]">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => handleMobileNav(event, link.href)}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.055, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-center justify-between border-b border-white/10 py-3.5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-zred">0{index + 1}</span>
                      <span className="font-display text-[2rem] font-bold uppercase leading-none tracking-[-0.04em] text-white transition-colors group-hover:text-zred xs:text-[2.35rem]">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={22}
                      className="text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zred"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto pt-8">
                <p className="eyebrow text-white/40">ZORMOS BY ZOMATO</p>
                <p className="mt-3 max-w-xs font-display text-[1.65rem] font-semibold leading-[1.1] tracking-[-0.035em]">
                  Your Temperature. <span className="text-zred">Your Way.</span>
                </p>

                <div className="mt-6 flex flex-col gap-3 xs:flex-row">
                  <a
                    href="#buy"
                    onClick={(event) => handleMobileNav(event, '#buy')}
                    className="btn btn-primary group flex-1"
                  >
                    Buy ZORMOS
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <button type="button" onClick={handleMobileBag} className="btn btn-outline-light group flex-1">
                    <ShoppingBag size={16} aria-hidden="true" />
                    Bag {count > 0 ? `(${count})` : ''}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
