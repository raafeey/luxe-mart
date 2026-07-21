import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'

export default function Stepper({
  value = 1,
  onChange,
  min = 1,
  max = 999,
  className,
}) {
  const dec = () => onChange?.(Math.max(min, value - 1))
  const inc = () => onChange?.(Math.min(max, value + 1))
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-ink-200 bg-white overflow-hidden',
        className,
      )}
    >
      <button
        onClick={dec}
        disabled={value <= min}
        className="h-8 w-8 flex items-center justify-center text-ink-600 hover:bg-ink-50 disabled:opacity-30"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[2rem] text-center text-sm font-medium text-ink-900">
        {value}
      </span>
      <button
        onClick={inc}
        disabled={value >= max}
        className="h-8 w-8 flex items-center justify-center text-ink-600 hover:bg-ink-50 disabled:opacity-30"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
