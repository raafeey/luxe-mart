import { cn } from '@/lib/cn'
import { prettyPrice } from '@/lib/format'

export default function PriceTag({
  price,
  otPrice,
  integral,
  isIntegral = false,
  size = 'md',
  className,
}) {
  const sizes = {
    sm: { now: 'text-sm', strike: 'text-[10px]', sub: 'text-[10px]' },
    md: { now: 'text-base', strike: 'text-xs', sub: 'text-xs' },
    lg: { now: 'text-xl', strike: 'text-xs', sub: 'text-sm' },
  }
  const s = sizes[size]

  if (isIntegral) {
    return (
      <span className={cn('inline-flex items-baseline gap-1', className)}>
        <span className={cn('font-bold text-gradient', s.now)}>{integral}</span>
        <span className={cn('text-ink-500', s.sub)}>points</span>
      </span>
    )
  }

  return (
    <span className={cn('inline-flex items-baseline gap-1.5', className)}>
      <span className={cn('font-bold text-rose-500', s.now)}>
        {prettyPrice(price)}
      </span>
      {otPrice && Number(otPrice) > Number(price) && (
        <span className={cn('text-ink-400 line-through', s.strike)}>
          {prettyPrice(otPrice)}
        </span>
      )}
    </span>
  )
}
