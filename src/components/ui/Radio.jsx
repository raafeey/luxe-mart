import { cn } from '@/lib/cn'

export default function Radio({ selected, onChange, className, label }) {
  return (
    <label
      className={cn(
        'inline-flex items-center gap-2 cursor-pointer select-none',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange?.()}
        className={cn(
          'h-5 w-5 rounded-full border-2 flex items-center justify-center transition',
          selected ? 'border-brand-500' : 'border-ink-300 hover:border-brand-400',
        )}
      >
        {selected && (
          <span className="h-2.5 w-2.5 rounded-full bg-brand-gradient" />
        )}
      </button>
      {label && <span className="text-sm text-ink-700">{label}</span>}
    </label>
  )
}
