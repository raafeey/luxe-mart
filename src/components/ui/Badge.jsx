import { cn } from '@/lib/cn'

const variants = {
  brand: 'bg-brand-gradient text-white',
  accent: 'bg-accent-400 text-ink-900',
  ink: 'bg-ink-900 text-white',
  emerald: 'bg-emerald-500 text-white',
  rose: 'bg-rose-500 text-white',
  soft: 'bg-brand-50 text-brand-700',
  outline: 'border border-ink-200 text-ink-700 bg-white',
}

export default function Badge({
  children,
  variant = 'brand',
  className,
  size = 'sm',
}) {
  const sizes = {
    xs: 'text-[10px] px-1.5 py-0.5',
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        sizes[size],
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
