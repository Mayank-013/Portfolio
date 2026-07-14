import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'

type BaseProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'gold'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const variants = {
  primary:
    'bg-white text-black hover:bg-neutral-200 border border-transparent',
  secondary:
    'bg-transparent text-neutral-100 border border-white/15 hover:border-white/30 hover:bg-white/5',
  ghost:
    'bg-transparent text-neutral-400 hover:text-white border border-transparent',
  // Kept for backwards compat, maps to white primary (monochrome)
  gold:
    'bg-white text-black hover:bg-neutral-200 border border-transparent',
}

const sizes = {
  sm: 'px-4 py-2 text-[13px] rounded-full',
  md: 'px-5 py-2.5 text-[14px] rounded-full',
  lg: 'px-7 py-3.5 text-[15px] rounded-full',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}
