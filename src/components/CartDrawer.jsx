import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  User,
  X,
} from 'lucide-react'
import { PRODUCT, formatINR } from '../data/product'
import { useCart } from '../context/CartContext'
import ResponsiveImage from './ui/ResponsiveImage'

const EASE = [0.22, 1, 0.36, 1]
const STEP_INDEX = { bag: 0, checkout: 1, done: 2 }
const STEP_LABELS = ['Bag', 'Details', 'Done']

const stepMotion = {
  initial: { opacity: 0, x: 22 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -18 },
  transition: { duration: 0.24, ease: EASE },
}

function QuantityStepper({ quantity, onChange, size = 'sm', label = 'quantity' }) {
  const buttonClass =
    size === 'sm'
      ? 'relative grid h-9 w-9 place-items-center rounded-full text-ink transition before:absolute before:-inset-1 before:content-[""] hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink'
      : 'relative grid h-10 w-10 place-items-center rounded-full text-ink transition before:absolute before:-inset-0.5 before:content-[""] hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink'

  return (
    <div className="inline-flex items-center rounded-full border border-ink/10 bg-[#F7F6F3] p-1">
      <button
        type="button"
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= 1}
        aria-label={`Decrease ${label}`}
        className={buttonClass}
      >
        <Minus size={14} strokeWidth={2.2} aria-hidden="true" />
      </button>
      <span
        aria-live="polite"
        className={`text-center font-display font-bold tabular-nums leading-none text-ink ${size === 'sm' ? 'w-8 text-sm' : 'w-9 text-base'}`}
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= PRODUCT.maxQuantity}
        aria-label={`Increase ${label}`}
        className={buttonClass}
      >
        <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
      </button>
    </div>
  )
}

export default function CartDrawer() {
  const {
    items,
    totalQuantity,
    hasNumericPrice,
    subtotalLabel,
    isOpen,
    step,
    reservation,
    closeCart,
    openCart,
    setQuantity,
    removeItem,
    placeReservation,
  } = useCart()

  const [form, setForm] = useState({ name: '', email: '' })
  const [errors, setErrors] = useState({})

  const closeButtonRef = useRef(null)
  const nameInputRef = useRef(null)
  const emailInputRef = useRef(null)
  const doneButtonRef = useRef(null)
  const lastFocusedRef = useRef(null)

  const effectiveStep = step === 'checkout' && items.length === 0 ? 'bag' : step
  const activeIndex = STEP_INDEX[effectiveStep] ?? 0

  const title =
    effectiveStep === 'bag'
      ? totalQuantity > 0
        ? `Your bag (${totalQuantity})`
        : 'Your bag'
      : effectiveStep === 'checkout'
        ? 'Almost yours.'
        : 'You’re on the list.'

  useEffect(() => {
    if (!isOpen) return undefined

    lastFocusedRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      const target = lastFocusedRef.current
      if (target && typeof target.focus === 'function') {
        window.setTimeout(() => target.focus(), 0)
      }
    }
  }, [isOpen, closeCart])

  useEffect(() => {
    if (!isOpen) return undefined
    const timer = window.setTimeout(() => {
      if (effectiveStep === 'checkout') nameInputRef.current?.focus()
      else if (effectiveStep === 'done') doneButtonRef.current?.focus()
      else closeButtonRef.current?.focus()
    }, 300)
    return () => window.clearTimeout(timer)
  }, [isOpen, effectiveStep])

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleReserve = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    setErrors(nextErrors)
    if (nextErrors.name) {
      nameInputRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailInputRef.current?.focus()
      return
    }

    placeReservation({
      name: form.name.trim(),
      email: form.email.trim(),
      quantity: totalQuantity,
    })
    setForm({ name: '', email: '' })
    setErrors({})
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close bag"
            onClick={closeCart}
            className="absolute inset-0 h-full w-full cursor-default bg-black/65 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 36, mass: 0.9 }}
            className="absolute right-0 top-0 flex h-[100dvh] w-full max-w-[460px] flex-col bg-[#F7F6F3] text-ink shadow-[-30px_0_80px_-30px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
              <div>
                <p className="eyebrow text-ink/40">
                  {effectiveStep === 'bag'
                    ? 'Your selection'
                    : effectiveStep === 'checkout'
                      ? 'Secure checkout'
                      : 'Reservation confirmed'}
                </p>
                <h2
                  id="cart-title"
                  className="mt-2 font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.045em] text-ink"
                >
                  {title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-white"
              >
                <X size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Progress */}
            <div className="grid grid-cols-3 gap-2 border-b border-ink/10 px-5 pb-4 sm:px-7" aria-hidden="true">
              {STEP_LABELS.map((label, index) => (
                <div key={label} className="flex items-center gap-2">
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[9px] font-semibold transition-colors duration-300 ${
                      index <= activeIndex ? 'bg-zred text-white' : 'bg-ink/[0.07] text-ink/40'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                      index <= activeIndex ? 'text-ink' : 'text-ink/35'
                    }`}
                  >
                    {label}
                  </span>
                  {index < STEP_LABELS.length - 1 && (
                    <span
                      className={`h-px min-w-2 flex-1 rounded-full ${
                        index < activeIndex ? 'bg-zred' : 'bg-ink/10'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <AnimatePresence mode="wait" initial={false}>
                {/* BAG */}
                {effectiveStep === 'bag' && (
                  <motion.div key="bag" {...stepMotion} className="flex min-h-full flex-col">
                    {items.length === 0 ? (
                      <div className="flex flex-1 flex-col items-center justify-center px-6 py-14 text-center">
                        <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-ink/40 shadow-soft">
                          <ShoppingBag size={30} strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.035em] text-ink">
                          Your bag is feeling light.
                        </h3>
                        <p className="mt-2 max-w-xs text-sm leading-6 text-ink/55">
                          Add the ZORMOS Launch Edition and get one step closer to your perfect sip.
                        </p>
                        <a href="#buy" onClick={closeCart} className="btn btn-primary group mt-7 w-full max-w-[260px]">
                          Add ZORMOS
                          <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={closeCart}
                          className="mt-3 px-3 py-2.5 text-xs font-semibold text-ink/45 underline underline-offset-4 transition-colors hover:text-ink"
                        >
                          Continue exploring
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex-1 px-5 py-5 sm:px-7">
                          {items.map((item) => (
                            <div
                              key={item.id}
                              className="rounded-[24px] border border-ink/[0.07] bg-white p-3 shadow-soft sm:p-4"
                            >
                              <div className="flex gap-4">
                                <div className="relative h-[108px] w-[84px] shrink-0 overflow-hidden rounded-2xl bg-[#070708]">
                                  <ResponsiveImage
                                    name="hero"
                                    width="560"
                                    height="840"
                                    sizes="100px"
                                    alt="ZORMOS Smart Thermos in matte black"
                                    className="h-full w-full object-cover object-[50%_42%]"
                                  />
                                </div>

                                <div className="flex min-w-0 flex-1 flex-col">
                                  <div className="flex items-start justify-between gap-3">
                                    <div>
                                      <p className="eyebrow text-[9px] text-zred">Launch Edition</p>
                                      <h3 className="mt-1.5 font-display text-[15px] font-bold leading-tight tracking-[-0.02em] text-ink">
                                        {PRODUCT.name}
                                      </h3>
                                      <p className="mt-1 text-xs text-ink/45">Matte Black</p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => removeItem(item.id)}
                                      aria-label="Remove ZORMOS from bag"
                                      className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink/35 transition-all duration-300 before:absolute before:-inset-1.5 before:content-[''] hover:bg-zred/10 hover:text-zred"
                                    >
                                      <Trash2 size={16} strokeWidth={1.9} aria-hidden="true" />
                                    </button>
                                  </div>

                                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                                    <QuantityStepper
                                      quantity={item.quantity}
                                      onChange={(next) => setQuantity(item.id, next)}
                                      label="bag quantity"
                                    />
                                    <p className="font-display text-[15px] font-bold leading-none tracking-[-0.02em] text-ink">
                                      {formatINR(PRODUCT.price)}
                                      {!hasNumericPrice && item.quantity > 1 && (
                                        <span className="ml-1 align-middle font-sans text-xs font-semibold tracking-normal text-ink/40">
                                          × {item.quantity}
                                        </span>
                                      )}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}

                          <div className="mt-4 flex gap-3 rounded-[20px] bg-ink p-4 text-white">
                            <Sparkles size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-zred" aria-hidden="true" />
                            <p className="text-xs leading-5 text-white/60">
                              You’re reserving the{' '}
                              <span className="font-semibold text-white">Matte Black Launch Edition</span>. Final
                              launch price and delivery date will be confirmed before dispatch.
                            </p>
                          </div>
                        </div>

                        {/* Summary */}
                        <div className="border-t border-ink/10 bg-white/70 px-5 py-5 sm:px-7 sm:py-6">
                          <div className="flex items-end justify-between gap-4">
                            <div>
                              <p className="eyebrow text-ink/45">Subtotal</p>
                              <p className="mt-1.5 text-xs text-ink/45">
                                {hasNumericPrice
                                  ? `${totalQuantity} item${totalQuantity > 1 ? 's' : ''}`
                                  : 'Launch price to be announced'}
                              </p>
                            </div>
                            <p
                              aria-live="polite"
                              className="font-display text-[1.85rem] font-extrabold leading-none tracking-[-0.045em] text-ink"
                            >
                              {subtotalLabel}
                              {!hasNumericPrice && totalQuantity > 1 && (
                                <span className="ml-1 align-middle font-sans text-sm font-semibold tracking-normal text-ink/40">
                                  × {totalQuantity}
                                </span>
                              )}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => openCart('checkout')}
                            className="btn btn-primary group mt-5 w-full !py-4"
                          >
                            Continue to checkout
                            <ArrowRight
                              size={17}
                              strokeWidth={2.2}
                              aria-hidden="true"
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </button>

                          <p className="mt-3 flex items-center justify-center gap-2 text-center text-[11px] text-ink/45">
                            <ShieldCheck size={13} strokeWidth={2} className="shrink-0 text-zred" aria-hidden="true" />
                            Reservations only · No payment today
                          </p>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {/* CHECKOUT / RESERVE */}
                {effectiveStep === 'checkout' && (
                  <motion.div key="checkout" {...stepMotion} className="flex min-h-full flex-col">
                    <div className="flex-1 px-5 py-6 sm:px-7">
                      <button
                        type="button"
                        onClick={() => openCart('bag')}
                        className="-my-2 inline-flex items-center gap-2 py-2 text-xs font-semibold text-ink/50 transition-colors duration-300 hover:text-ink"
                      >
                        <ArrowLeft size={14} strokeWidth={2.2} aria-hidden="true" />
                        Back to bag
                      </button>

                      <h3 className="mt-5 font-display text-[1.4rem] font-bold leading-tight tracking-[-0.035em] text-ink">
                        Reserve your Launch Edition
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink/55">
                        Enter your details and we’ll lock in your ZORMOS reservation. No payment is needed today.
                      </p>

                      {/* Order summary */}
                      <div className="mt-5 flex items-center gap-4 rounded-[22px] border border-ink/[0.07] bg-white p-3.5 shadow-soft">
                        <div className="relative h-[88px] w-[70px] shrink-0 overflow-hidden rounded-2xl bg-[#070708]">
                          <ResponsiveImage
                            name="hero"
                            width="560"
                            height="840"
                            sizes="90px"
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full object-cover object-[50%_42%]"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm font-bold leading-tight tracking-[-0.02em] text-ink">
                            {PRODUCT.name}
                          </p>
                          <p className="mt-1 text-xs text-ink/45">Matte Black · Launch Edition</p>
                          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                            Qty {totalQuantity}
                            <span className="mx-1.5 text-ink/20">/</span>
                            {formatINR(PRODUCT.price)} each
                          </p>
                        </div>
                        <p className="shrink-0 text-right font-display text-[15px] font-bold leading-none tracking-[-0.02em] text-ink">
                          {subtotalLabel}
                          {!hasNumericPrice && totalQuantity > 1 && (
                            <span className="mt-1 block text-right font-sans text-[10px] font-semibold tracking-normal text-ink/40">
                              × {totalQuantity}
                            </span>
                          )}
                        </p>
                      </div>

                      <form onSubmit={handleReserve} noValidate className="mt-6">
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="res-name" className="eyebrow block text-ink/45">
                              Full name
                            </label>
                            <div className="relative mt-2">
                              <User
                                size={16}
                                strokeWidth={1.9}
                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
                                aria-hidden="true"
                              />
                              <input
                                ref={nameInputRef}
                                id="res-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Your name"
                                value={form.name}
                                onChange={handleFieldChange}
                                aria-invalid={errors.name ? 'true' : 'false'}
                                aria-describedby={errors.name ? 'res-name-error' : undefined}
                                className={`w-full rounded-2xl border bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-ink outline-none transition-all duration-200 placeholder:text-ink/30 focus:border-zred focus:ring-4 focus:ring-zred/10 ${
                                  errors.name ? 'border-zred' : 'border-ink/10'
                                }`}
                              />
                            </div>
                            {errors.name && (
                              <p id="res-name-error" className="mt-1.5 text-xs font-medium text-zred">
                                {errors.name}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="res-email" className="eyebrow block text-ink/45">
                              Email address
                            </label>
                            <div className="relative mt-2">
                              <Mail
                                size={16}
                                strokeWidth={1.9}
                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
                                aria-hidden="true"
                              />
                              <input
                                ref={emailInputRef}
                                id="res-email"
                                name="email"
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleFieldChange}
                                aria-invalid={errors.email ? 'true' : 'false'}
                                aria-describedby={errors.email ? 'res-email-error' : undefined}
                                className={`w-full rounded-2xl border bg-white py-3.5 pl-11 pr-4 text-sm font-medium text-ink outline-none transition-all duration-200 placeholder:text-ink/30 focus:border-zred focus:ring-4 focus:ring-zred/10 ${
                                  errors.email ? 'border-zred' : 'border-ink/10'
                                }`}
                              />
                            </div>
                            {errors.email && (
                              <p id="res-email-error" className="mt-1.5 text-xs font-medium text-zred">
                                {errors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <button type="submit" className="btn btn-primary group mt-6 w-full !py-4">
                          Confirm reservation
                          <ArrowRight
                            size={17}
                            strokeWidth={2.2}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </button>

                        <p className="mt-3 flex items-start justify-center gap-2 text-center text-[11px] leading-5 text-ink/45">
                          <ShieldCheck size={13} strokeWidth={2} className="mt-0.5 shrink-0 text-zred" aria-hidden="true" />
                          No payment is collected today. Launch price and delivery details are shared before
                          dispatch.
                        </p>
                      </form>
                    </div>
                  </motion.div>
                )}

                {/* DONE */}
                {effectiveStep === 'done' && (
                  <motion.div
                    key="done"
                    {...stepMotion}
                    className="flex min-h-full flex-col items-center justify-center px-6 py-12 text-center sm:px-8"
                  >
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.05 }}
                      className="grid h-20 w-20 place-items-center rounded-full bg-zred text-white shadow-red-glow"
                    >
                      <Check size={34} strokeWidth={2.4} aria-hidden="true" />
                    </motion.span>

                    <p className="eyebrow mt-6 text-zred">
                      Reservation {reservation?.ref || 'confirmed'}
                    </p>
                    <h3 className="mt-3 max-w-[12ch] font-display text-[2.05rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink">
                      Your ZORMOS is reserved.
                    </h3>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-ink/55">
                      Thank you{reservation?.name ? `, ${reservation.name.split(' ')[0]}` : ''}. Your Launch Edition
                      is on our list. We’ll share launch pricing and delivery details at{' '}
                      <span className="font-semibold text-ink">{reservation?.email}</span>.
                    </p>

                    <dl className="mt-6 w-full max-w-sm space-y-3 rounded-[24px] border border-ink/[0.07] bg-white p-4 text-left shadow-soft sm:p-5">
                      <div className="flex items-start justify-between gap-4">
                        <dt className="eyebrow text-ink/40">Product</dt>
                        <dd className="text-right font-display text-[13px] font-semibold tracking-[-0.01em] text-ink">
                          {PRODUCT.name}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="eyebrow text-ink/40">Edition</dt>
                        <dd className="text-right font-display text-[13px] font-semibold tracking-[-0.01em] text-ink">
                          Matte Black · Launch
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="eyebrow text-ink/40">Quantity</dt>
                        <dd className="text-right font-display text-[13px] font-semibold tracking-[-0.01em] text-ink">
                          {reservation?.quantity || 1}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="eyebrow text-ink/40">Price</dt>
                        <dd className="text-right font-display text-[13px] font-semibold tracking-[-0.01em] text-ink">
                          {formatINR(PRODUCT.price)}
                          {!hasNumericPrice ? ' · TBA' : ''}
                        </dd>
                      </div>
                    </dl>

                    <button
                      ref={doneButtonRef}
                      type="button"
                      onClick={closeCart}
                      className="btn btn-primary group mt-6 w-full max-w-sm !py-4"
                    >
                      Continue exploring
                      <ArrowRight
                        size={17}
                        strokeWidth={2.2}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                    <p className="mt-4 text-[11px] text-ink/40">No payment has been collected.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
