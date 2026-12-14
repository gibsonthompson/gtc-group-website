import { ReactNode } from 'react'

// Shared navy header band for inner pages, with the lane route line as its single accent
export default function PageHero({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <RouteLine className="pointer-events-none absolute -right-24 bottom-0 hidden h-[220px] w-[720px] opacity-60 md:block" />
      <div className="wrap relative py-16 md:py-24">
        <h1 className="max-w-[17ch] text-[40px] text-white sm:text-[52px] md:text-[60px]">{title}</h1>
        {intro && <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-white/70 md:text-[19px]">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}

// Origin to destination: the lane, drawn once
export function RouteLine({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 720 220" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 196 C 190 196, 230 70, 380 70 S 600 22, 696 22"
        stroke="#C9A452"
        strokeWidth="1.5"
        pathLength={1}
        strokeDasharray="1"
        className="animate-draw-route"
      />
      <path d="M24 196 C 190 196, 230 70, 380 70 S 600 22, 696 22" stroke="#C9A452" strokeOpacity="0.12" strokeWidth="9" />
      <circle cx="24" cy="196" r="5" fill="#0B1628" stroke="#C9A452" strokeWidth="1.5" />
      <circle cx="696" cy="22" r="5" fill="#C9A452" />
    </svg>
  )
}
