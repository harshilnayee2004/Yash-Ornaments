import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'gold' | 'outline' | 'whatsapp' | 'ghost'
  className?: string
  icon?: ReactNode
  external?: boolean
}

export function Button({
  href,
  children,
  variant = 'gold',
  className,
  icon,
  external = true,
}: ButtonProps) {
  const variants = {
    gold: 'border border-gold-500/35 bg-gold-500/12 text-gold-200 font-medium',
    outline: 'border border-gold-500/25 text-gold-300 bg-transparent',
    whatsapp: 'bg-[#25D366] text-white font-semibold',
    ghost: 'text-gold-300',
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[15px] active:scale-[0.98] sm:text-base',
        variants[variant],
        className,
      )}
    >
      {icon}
      {children}
    </a>
  )
}
