import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, Plus } from 'lucide-react'
import { FAQS } from '../data/product'
import Reveal from './ui/Reveal'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => setOpenIndex((current) => (current === index ? -1 : index))

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative overflow-hidden bg-mist text-ink">
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(226,55,68,0.08),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="container-x section-pad relative z-10">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 xl:gap-24">
          {/* Intro */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow flex items-center gap-3 text-ink/45">
              <span className="h-px w-7 bg-zred" aria-hidden="true" />
              Good to Know
            </p>
            <h2 id="faq-heading" className="h2-display mt-5 max-w-[9ch] font-display font-extrabold uppercase">
              Questions? <span className="text-zred">Answered.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-7 text-ink/60">
              Everything you need to know before ZORMOS becomes part of your everyday ritual.
            </p>

            <div className="grain relative mt-8 max-w-sm overflow-hidden rounded-[28px] bg-ink p-6 text-white sm:p-7">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-zred/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-zred text-white">
                  <Mail size={19} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-xl font-bold tracking-[-0.03em]">Still curious?</p>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  Our team is happy to help with everything from features to launch reservations.
                </p>
                <a
                  href="mailto:hello@zormos.in"
                  className="group mt-5 inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:text-zred"
                >
                  Talk to the ZORMOS team
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Accordion */}
          <Reveal delay={0.1}>
            <div className="border-t border-ink/10">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index
                const panelId = `faq-panel-${index}`
                const buttonId = `faq-button-${index}`

                return (
                  <div key={faq.question} className="border-b border-ink/10">
                    <div
                      className={`transition-all duration-300 ${
                        isOpen ? '-mx-2 rounded-[24px] bg-white px-2 shadow-soft sm:-mx-4 sm:px-4' : ''
                      }`}
                    >
                      <h3>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggle(index)}
                          className="group flex w-full items-start gap-3.5 py-5 text-left sm:gap-5 sm:py-6"
                        >
                          <span
                            className={`mt-1 w-5 shrink-0 font-mono text-[10px] font-medium transition-colors ${
                              isOpen ? 'text-zred' : 'text-ink/35'
                            }`}
                            aria-hidden="true"
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`flex-1 font-display text-[1.02rem] font-semibold leading-snug tracking-[-0.02em] transition-colors duration-300 sm:text-[1.2rem] ${
                              isOpen ? 'text-ink' : 'text-ink/80 group-hover:text-zred'
                            }`}
                          >
                            {faq.question}
                          </span>
                          <span
                            className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                              isOpen
                                ? 'rotate-45 border-zred bg-zred text-white'
                                : 'border-ink/15 bg-white text-ink group-hover:border-ink/40'
                            }`}
                            aria-hidden="true"
                          >
                            <Plus size={15} strokeWidth={2.2} />
                          </span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pl-[34px] pr-2 text-sm leading-7 text-ink/60 sm:pl-[45px] sm:pr-12 sm:text-[15px]">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
