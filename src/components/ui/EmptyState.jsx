import { motion } from 'framer-motion'

export default function EmptyState({
  title = 'Nothing here yet',
  description = '',
  action,
  icon,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-8 text-center"
    >
      <div className="mb-6 h-32 w-32 rounded-full bg-brand-gradient-soft flex items-center justify-center">
        {icon ?? <DefaultIllustration />}
      </div>
      <h3 className="text-base font-semibold text-ink-900">{title}</h3>
      {description && (
        <p className="mt-1.5 text-sm text-ink-500 max-w-xs">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  )
}

function DefaultIllustration() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none">
      <defs>
        <linearGradient id="emp-g" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <path
        d="M14 22h4l4 26h20l4-18H22"
        stroke="url(#emp-g)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="26" cy="54" r="3" fill="url(#emp-g)" />
      <circle cx="42" cy="54" r="3" fill="url(#emp-g)" />
      <path
        d="M30 18l8-6M34 18l-2-9"
        stroke="#F59E0B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
