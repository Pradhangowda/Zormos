import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function Toast() {
  const { notice } = useCart()

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[100] flex justify-center px-4 sm:bottom-7"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {notice && (
          <motion.div
            key={notice.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full border border-white/10 bg-white px-4 py-3 text-ink shadow-[0_20px_60px_-20px_rgba(0,0,0,0.55)]"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-zred text-white">
              <Check size={14} strokeWidth={2.6} aria-hidden="true" />
            </span>
            <p className="text-[13px] font-semibold leading-5">{notice.message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
