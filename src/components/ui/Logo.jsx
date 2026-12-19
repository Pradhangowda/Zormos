export default function Logo({ theme = 'light', compact = false, className = '', onClick }) {
  const ink = theme === 'light' ? 'text-white' : 'text-ink'
  const sub = theme === 'light' ? 'border-white/20 text-white/55' : 'border-ink/15 text-ink/55'

  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="ZORMOS by Zomato — back to top"
      className={`group inline-flex shrink-0 items-baseline gap-2.5 ${className}`}
    >
      <span className={`font-display text-[1.45rem] font-extrabold leading-none tracking-[-0.055em] ${ink}`}>
        ZORMOS<span className="text-zred">.</span>
      </span>
      {!compact && (
        <span
          className={`border-l pl-2.5 font-mono text-[9px] font-medium uppercase leading-[1.35] tracking-[0.16em] ${sub}`}
        >
          by Zomato
        </span>
      )}
    </a>
  )
}
