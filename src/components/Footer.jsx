import { ArrowUp, Facebook, Instagram, Mail, Youtube } from 'lucide-react'
import { FOOTER_LINKS } from '../data/product'
import Logo from './ui/Logo'

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: Facebook },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: Youtube },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
    window.history.replaceState(null, '', '#home')
  }

  return (
    <footer id="contact" className="grain relative overflow-hidden bg-[#070708] text-white">
      <div
        className="pointer-events-none absolute -right-32 top-[-20%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(226,55,68,0.24),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 grid-lines-dark opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container-x relative z-10 pt-16 sm:pt-20 lg:pt-24">
        {/* Footer tagline */}
        <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end lg:gap-12">
          <h2 className="max-w-[15ch] font-display text-[clamp(2.05rem,5.2vw,4.95rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.055em] text-white">
            Stay Smart. Stay Fresh. <span className="text-zred">Stay ZORMOS.</span>
          </h2>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex shrink-0 items-center gap-3"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 transition-colors duration-300 group-hover:text-white">
              Back to top
            </span>
            <span className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:border-zred group-hover:bg-zred">
              <ArrowUp size={18} strokeWidth={2} aria-hidden="true" />
            </span>
          </button>
        </div>

        <div className="mt-10 h-px bg-white/10 lg:mt-12" aria-hidden="true" />

        {/* Footer columns */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 lg:mt-12 lg:gap-x-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5 lg:col-span-4">
            <Logo theme="light" />
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/50">
              ZORMOS is a smart temperature-controlled thermos by Zomato — designed to keep every drink exactly
              the way you like it, from first sip to last.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {SOCIALS.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ZORMOS on ${social.label}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.12] bg-white/[0.04] text-white/65 transition-all duration-300 hover:-translate-y-0.5 hover:border-zred hover:bg-zred hover:text-white"
                  >
                    <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore ZORMOS" className="md:col-span-3 lg:col-span-2 lg:col-start-6">
            <h3 className="eyebrow text-white/35">Explore</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline hover:decoration-zred"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support" className="md:col-span-4 lg:col-span-2">
            <h3 className="eyebrow text-white/35">Support</h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 underline-offset-4 transition-colors duration-300 hover:text-white hover:underline hover:decoration-zred"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 md:col-span-12 lg:col-span-3">
            <h3 className="eyebrow text-white/35">Contact Us</h3>
            <p className="mt-5 text-sm leading-6 text-white/50">
              Questions, ideas or launch enquiries? We would love to hear from you.
            </p>
            <a
              href="mailto:hello@zormos.in"
              className="group mt-4 inline-flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-[-0.01em] text-white transition-colors duration-300 hover:text-zred"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.12] bg-white/[0.04] text-zred transition-colors duration-300 group-hover:border-zred group-hover:bg-zred group-hover:text-white">
                <Mail size={15} strokeWidth={2} aria-hidden="true" />
              </span>
              hello@zormos.in
            </a>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
              Your Temperature. Your Way.
            </p>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="mt-14 select-none overflow-hidden sm:mt-16 lg:mt-20" aria-hidden="true">
          <p className="whitespace-nowrap text-center font-display text-[19.4vw] font-extrabold leading-[0.78] tracking-[-0.075em] text-white">
            ZORMOS<span className="text-zred">.</span>
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 py-6 text-xs leading-5 text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} ZORMOS by Zomato. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Stay Smart. Stay Fresh. Stay ZORMOS.</span>
            <span className="text-white/15" aria-hidden="true">
              /
            </span>
            <span>Made for every moment.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
