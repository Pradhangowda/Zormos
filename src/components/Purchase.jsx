import { useState } from 'react'
import {
  ArrowRight,
  BatteryCharging,
  Flame,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Thermometer,
} from 'lucide-react'
import { PRODUCT, formatINR } from '../data/product'
import { useCart } from '../context/CartContext'
import Reveal from './ui/Reveal'
import ResponsiveImage from './ui/ResponsiveImage'

const INCLUDED = [
  { label: 'Digital temperature display', icon: Thermometer },
  { label: 'Built-in power bank', icon: BatteryCharging },
  { label: 'Up to 24 hours cold', icon: Snowflake },
  { label: 'Up to 12 hours hot', icon: Flame },
]

export default function Purchase() {
  const [quantity, setQuantity] = useState(1)
  const { addToCart, buyNow } = useCart()

  const hasNumericPrice = typeof PRODUCT.price === 'number' && !Number.isNaN(PRODUCT.price)
  const priceLabel = formatINR(PRODUCT.price)
  const totalLabel = hasNumericPrice ? formatINR(PRODUCT.price * quantity) : priceLabel

  const decrease = () => setQuantity((current) => Math.max(1, current - 1))
  const increase = () => setQuantity((current) => Math.min(PRODUCT.maxQuantity, current + 1))

  return (
    <section
      id="buy"
      aria-labelledby="buy-heading"
      className="grain relative overflow-hidden bg-zred text-white"
    >
      {/* Bold campaign backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(255,255,255,0.22),transparent_34%),radial-gradient(circle_at_92%_88%,rgba(17,17,17,0.38),transparent_46%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 grid-lines-dark opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-12 left-1/2 hidden -translate-x-1/2 select-none whitespace-nowrap font-display text-[22vw] font-extrabold leading-none tracking-[-0.07em] text-white/[0.06] sm:block"
        aria-hidden="true"
      >
        ZORMOS
      </div>

      <div className="container-x section-pad relative z-10">
        {/* Header */}
        <div className="grid gap-7 lg:grid-cols-[1.18fr_0.82fr] lg:items-end lg:gap-14">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-white">
              <span className="h-px w-7 bg-white" aria-hidden="true" />
              Launch Edition / Secure Yours
            </p>
            <h2 id="buy-heading" className="h2-display mt-5 max-w-[15ch] font-display font-extrabold uppercase">
              Ready to experience <span className="text-ink">smart hydration?</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-7 text-white lg:pb-2 lg:text-base lg:leading-8">
              Your next favourite ritual is almost here. Choose your quantity and be first in line for the ZORMOS
              Launch Edition.
            </p>
          </Reveal>
        </div>

        {/* Commerce card */}
        <Reveal delay={0.08} className="mt-10 sm:mt-12 lg:mt-14">
          <div className="overflow-hidden rounded-[32px] bg-[#F7F6F3] text-ink shadow-[0_50px_120px_-40px_rgba(17,17,17,0.6)] sm:rounded-[40px]">
            <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
              {/* Product visual */}
              <div className="relative m-3 min-h-[480px] overflow-hidden rounded-[26px] bg-[#070708] text-white sm:m-4 sm:min-h-[540px] sm:rounded-[30px] lg:m-5 lg:min-h-[640px]">
                <div
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_56%,rgba(226,55,68,0.42),rgba(226,55,68,0.06)_44%,transparent_72%)]"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 grid-lines-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
                  aria-hidden="true"
                />
                <div
                  className="absolute left-1/2 top-[50%] aspect-square w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]"
                  aria-hidden="true"
                />
                <div
                  className="absolute left-1/2 top-[50%] aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.1] animate-spin-slow"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-4 sm:gap-3 sm:p-5">
                  <span className="whitespace-nowrap rounded-full glass-dark px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/75 sm:px-3.5 sm:tracking-[0.18em]">
                    <span className="sm:hidden">ZORMOS</span>
                    <span className="hidden sm:inline">ZORMOS / Smart Thermos</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-zred px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-white sm:px-3.5 sm:tracking-[0.16em]">
                    <Sparkles size={12} strokeWidth={2.2} aria-hidden="true" />
                    Launch Edition
                  </span>
                </div>

                <ResponsiveImage
                  name="hero"
                  width="1024"
                  height="1536"
                  sizes="(max-width: 1023px) 86vw, 42vw"
                  alt="ZORMOS Smart Thermos in matte black with digital temperature display and red accent rings"
                  className="absolute inset-0 h-full w-full px-6 pb-16 pt-12 object-contain object-center mix-blend-lighten [mask-image:linear-gradient(to_bottom,black_86%,transparent_100%)] sm:px-10 sm:pb-16 sm:pt-14"
                />

                <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div className="rounded-2xl glass-dark px-4 py-3">
                    <p className="eyebrow text-[9px] text-white/40">Finish</p>
                    <p className="mt-1.5 flex items-center gap-2.5 font-display text-[13px] font-semibold tracking-[-0.01em] text-white">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/30 bg-[#111] shadow-[0_0_0_2px_rgba(226,55,68,0.75)]"
                        aria-hidden="true"
                      />
                      Matte Black
                    </p>
                  </div>
                  <p className="whitespace-nowrap rounded-full glass-dark px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/65">
                    24H Cold · 12H Hot
                  </p>
                </div>
              </div>

              {/* Purchase details */}
              <div className="flex flex-col justify-center px-5 pb-8 pt-2 sm:px-8 sm:pb-10 sm:pt-4 lg:px-8 lg:py-10 xl:px-12">
                <p className="eyebrow text-ink/45">ZORMOS Smart Thermos</p>
                <h3 className="mt-4 max-w-[12ch] font-display text-[2.25rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink sm:text-[2.7rem] xl:text-[3rem]">
                  Your temperature. <span className="text-zred">Your way.</span>
                </h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-ink/60 sm:text-[15px] sm:leading-7">
                  A precision-engineered smart thermos with a live temperature display, built-in power bank and
                  serious thermal retention — all in one refined matte-black body.
                </p>

                {/* Price */}
                <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-y border-ink/10 py-5">
                  <div>
                    <p className="eyebrow text-ink/45">Launch price</p>
                    <p className="mt-2 font-display text-[2.4rem] font-extrabold leading-none tracking-[-0.05em] text-ink sm:text-[2.75rem]">
                      {priceLabel}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-ink/45">
                      {hasNumericPrice
                        ? 'Launch Edition · Limited first run'
                        : 'Final launch price to be announced'}
                    </p>
                  </div>
                  <span className="mb-1 inline-flex items-center gap-2 rounded-full border border-zred/20 bg-zred/10 px-3.5 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-zred">
                    <span className="h-1.5 w-1.5 rounded-full bg-zred" aria-hidden="true" />
                    Launch Edition
                  </span>
                </div>

                {/* Included */}
                <ul className="mt-5 grid gap-x-5 gap-y-2.5 xs:grid-cols-2">
                  {INCLUDED.map((item) => {
                    const Icon = item.icon
                    return (
                      <li key={item.label} className="flex items-center gap-2.5 text-[13px] font-medium text-ink/70">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-zred/10 text-zred">
                          <Icon size={12} strokeWidth={2.4} aria-hidden="true" />
                        </span>
                        {item.label}
                      </li>
                    )
                  })}
                </ul>

                {/* Quantity + total */}
                <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow mb-2.5 text-ink/45" id="quantity-label">
                      Quantity
                    </p>
                    <div
                      role="group"
                      aria-labelledby="quantity-label"
                      className="inline-flex items-center rounded-full border border-ink/[0.12] bg-white p-1.5 shadow-soft"
                    >
                      <button
                        type="button"
                        onClick={decrease}
                        disabled={quantity <= 1}
                        aria-label="Decrease quantity"
                        className="grid h-11 w-11 place-items-center rounded-full text-ink transition-all duration-200 hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink"
                      >
                        <Minus size={16} strokeWidth={2.2} aria-hidden="true" />
                      </button>
                      <span
                        aria-live="polite"
                        className="w-10 text-center font-display text-lg font-bold tabular-nums leading-none text-ink"
                      >
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={increase}
                        disabled={quantity >= PRODUCT.maxQuantity}
                        aria-label="Increase quantity"
                        className="grid h-11 w-11 place-items-center rounded-full text-ink transition-all duration-200 hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink"
                      >
                        <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="eyebrow text-ink/45">Total</p>
                    <p
                      aria-live="polite"
                      className="mt-2.5 font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.04em] text-ink"
                    >
                      {totalLabel}
                      {!hasNumericPrice && quantity > 1 && (
                        <span className="ml-1.5 align-middle font-sans text-sm font-semibold tracking-normal text-ink/40">
                          × {quantity}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button type="button" onClick={() => addToCart(quantity)} className="btn btn-outline-dark group w-full !py-4">
                    <ShoppingBag size={17} strokeWidth={2} aria-hidden="true" />
                    Add to Cart
                  </button>
                  <button type="button" onClick={() => buyNow(quantity)} className="btn btn-primary group w-full !py-4">
                    Buy Now
                    <ArrowRight
                      size={17}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </div>

                <p className="mt-4 flex items-start gap-2.5 text-xs leading-5 text-ink/45">
                  <ShieldCheck size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-zred" aria-hidden="true" />
                  Launch reservations only — no payment is collected today. Final price and delivery details are
                  shared before dispatch.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
