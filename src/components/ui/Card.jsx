import { cn } from '@/lib/cn'

export default function Card({ className, children, padded = true, ...rest }) {
  return (
    <div
      className={cn(
        'rounded-3xl bg-white border border-ink-100 shadow-soft',
        padded && 'p-4',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
