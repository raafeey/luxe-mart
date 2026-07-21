import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function SectionHeader({ title, subtitle, to, eyebrow }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6">
      <div>
        {eyebrow && (
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-600 mb-2">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl md:text-3xl font-extrabold text-ink-900 leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-ink-500 mt-1.5">{subtitle}</p>
        )}
      </div>
      {to && (
        <Link
          to={to}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 shrink-0"
        >
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  )
}
