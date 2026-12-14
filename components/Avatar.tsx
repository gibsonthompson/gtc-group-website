import Image from 'next/image'

// Headshot, or brass initials on navy until a photo is added
export default function Avatar({ name, img, size, className = '' }: { name: string; img: string | null; size: number; className?: string }) {
  if (img) {
    return <Image src={img} alt={name} width={size * 2} height={size * 2} className={`shrink-0 rounded-full object-cover ${className}`} />
  }
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2)
  return (
    <span
      role="img"
      aria-label={name}
      className={`flex shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-gold-400 ${className}`}
      style={{ fontSize: Math.round(size * 0.36) }}
    >
      {initials}
    </span>
  )
}
