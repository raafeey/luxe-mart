import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

export default function Switch({ checked, onChange, className }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      className={cn(
        'relative inline-flex h-7 w-12 items-center rounded-full transition',
        checked ? 'bg-brand-gradient' : 'bg-ink-200',
        className,
      )}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 700, damping: 30 }}
        className={cn(
          'inline-block h-5 w-5 transform rounded-full bg-white shadow-md',
          checked ? 'translate-x-6' : 'translate-x-1',
        )}
      />
    </button>
  )
}
