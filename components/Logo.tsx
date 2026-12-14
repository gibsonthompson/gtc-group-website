import Image from 'next/image'

// Brand lockup that mirrors the official logo: globe mark, Garamond wordmark, tracked sans line
export default function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const mark = size === 'lg' ? 44 : 38
  return (
    <span className="flex items-center gap-3">
      <Image src="/logo.png" alt="" width={mark} height={mark} className="shrink-0" priority />
      <span className="leading-none">
        <span className={`block font-display font-medium text-white ${size === 'lg' ? 'text-[24px]' : 'text-[21px]'}`}>
          The GTC Group
        </span>
        <span className="mt-1 block font-body text-[9.5px] font-light uppercase tracking-[0.32em] text-gold-400">
          Logistics Advisory
        </span>
      </span>
    </span>
  )
}
