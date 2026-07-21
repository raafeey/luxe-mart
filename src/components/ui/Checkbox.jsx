import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

export default function Checkbox({ checked, onChange, className, label }) {
  const toggle = () => onChange?.(!checked)
  return (
    <label
      className={cn(
        'inline-flex items-center gap-2 cursor-pointer select-none',
        className,
      )}
    >
      <button
        type="button"
        onClick={toggle}
        className={cn(
          'h-5 w-5 rounded-md border-2 flex items-center justify-center transition',
          checked
            ? 'bg-brand-gradient border-transparent text-white'
            : 'border-ink-300 bg-white hover:border-brand-400',
        )}
        aria-pressed={checked}
      >
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </button>
      {label && <span className="text-sm text-ink-700">{label}</span>}
    </label>
  )
}
